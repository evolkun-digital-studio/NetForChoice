export type Decision = "ok" | "busy" | "limit";
export interface ChatStore {
  acquire(visitor: string, lease: string, limit: number): Promise<Decision>;
  release(visitor: string, lease: string): Promise<void>;
  read(key: string): Promise<string | null>;
  write(key: string, value: string): Promise<void>;
}
const day = 86400000;
export async function digest(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}
// Local development and deterministic tests only. Production uses the atomic Redis script.
export function memoryStore(): ChatStore {
  const visitors = new Map<string, { times: number[]; lease: string; until: number }>();
  const cache = new Map<string, { value: string; until: number }>();
  let date = -1,
    count = 0;
  return {
    async acquire(visitor, lease, limit) {
      const now = Date.now();
      if (date !== Math.floor(now / day)) {
        date = Math.floor(now / day);
        count = 0;
      }
      const row = visitors.get(visitor);
      if (row && row.until > now) return "busy";
      const times = (row?.times ?? []).filter((t) => now - t < day);
      if (count >= limit || times.length >= 40 || times.filter((t) => now - t < 60000).length >= 8)
        return "limit";
      count++;
      visitors.set(visitor, { times: [...times, now], lease, until: now + 30000 });
      return "ok";
    },
    async release(visitor, lease) {
      const row = visitors.get(visitor);
      if (row?.lease === lease) row.until = 0;
    },
    async read(key) {
      const row = cache.get(key);
      return row && row.until > Date.now() ? row.value : null;
    },
    async write(key, value) {
      cache.set(key, { value, until: Date.now() + day });
    },
  };
}
const local = memoryStore();
// One sorted set per IP for both rolling windows. Site quota resets at midnight UTC.
const reserve = `
if redis.call('EXISTS',KEYS[1])==1 then return 'busy' end
local now=tonumber(ARGV[1])
redis.call('ZREMRANGEBYSCORE',KEYS[2],'-inf',now-86400000)
if redis.call('ZCARD',KEYS[2])>=40 or redis.call('ZCOUNT',KEYS[2],'('..(now-60000),'+inf')>=8 or tonumber(redis.call('GET',KEYS[3]) or 0)>=tonumber(ARGV[3]) then return 'limit' end
redis.call('SET',KEYS[1],ARGV[2],'EX',30)
redis.call('ZADD',KEYS[2],now,ARGV[2])
redis.call('EXPIRE',KEYS[2],86400)
redis.call('INCR',KEYS[3])
redis.call('EXPIRE',KEYS[3],86400)
return 'ok'`;
const unlock =
  "if redis.call('GET',KEYS[1])==ARGV[1] then return redis.call('DEL',KEYS[1]) end return 0";
export function getStore(): ChatStore {
  const url = process.env["UPSTASH_REDIS_REST_URL"],
    token = process.env["UPSTASH_REDIS_REST_TOKEN"];
  if (import.meta.env.DEV && !url && !token) return local;
  if (!url?.startsWith("https://") || !token) throw Error("Chat storage unavailable");
  async function command(...args: (string | number)[]) {
    const response = await fetch(url!, {
      method: "POST",
      redirect: "error",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) throw Error("Store unavailable");
    const data = await response.json();
    if (data.error) throw Error("Store error");
    return data.result;
  }
  return {
    async acquire(id, lease, limit) {
      const now = Date.now();
      const state = await command(
        "EVAL",
        reserve,
        3,
        "xeno:lock:" + id,
        "xeno:ip:" + id,
        "xeno:site:" + Math.floor(now / day),
        now,
        lease,
        limit,
      );
      if (!["ok", "busy", "limit"].includes(state)) throw Error("Invalid quota state");
      return state;
    },
    async release(id, lease) {
      await command("EVAL", unlock, 1, "xeno:lock:" + id, lease);
    },
    async read(key) {
      return command("GET", "xeno:v2:" + key);
    },
    async write(key, value) {
      await command("SET", "xeno:v2:" + key, value, "EX", 86400);
    },
  };
}
