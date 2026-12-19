import { z } from "zod";
import { isIP } from "node:net";
import { answer } from "./answer.server";
import { digest, getStore } from "./store.server";
import type { Frame } from "./shared";

const schema = z
  .object({
    messages: z
      .array(
        z.discriminatedUnion("role", [
          z
            .object({ role: z.literal("user"), content: z.string().max(500).trim().min(1) })
            .strict(),
          z
            .object({ role: z.literal("assistant"), content: z.string().max(4000).trim().min(1) })
            .strict(),
        ]),
      )
      .max(5)
      .min(1)
      .refine(
        (ms) =>
          ms.length % 2 === 1 && ms.every((m, i) => m.role === (i % 2 ? "assistant" : "user")),
      ),
  })
  .strict();
const maxBytes = 32768;
async function parse(request: Request) {
  if (!request.body || Number(request.headers.get("content-length")) > maxBytes) throw Error();
  const reader = request.body.getReader(),
    decoder = new TextDecoder("utf-8", { fatal: true });
  let raw = "",
    length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > maxBytes) {
      void reader.cancel();
      throw Error();
    }
    raw += decoder.decode(value, { stream: true });
  }
  return schema.parse(JSON.parse(raw + decoder.decode())).messages;
}
const headers = {
  "Content-Type": "application/x-ndjson; charset=utf-8",
  "Cache-Control": "no-store, no-transform",
  "X-Content-Type-Options": "nosniff",
  "X-Accel-Buffering": "no",
};
function fail(status: number) {
  return new Response(null, { status, headers });
}
export async function handleChat(request: Request, peer?: string) {
  const url = new URL(request.url);
  const local = import.meta.env.DEV && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  const origin =
    process.env["CHAT_ORIGIN"] || (local ? url.origin : "https://www.netforchoice.com");
  if (
    request.method !== "POST" ||
    request.headers.get("origin") !== origin ||
    url.origin !== origin
  )
    return fail(403);
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? ""))
    return fail(415);
  const trusted = process.env["CHAT_IP_HEADER"];
  const ip = trusted ? request.headers.get(trusted) : peer || (local ? "127.0.0.1" : null);
  if (!ip || !isIP(ip)) return fail(503);
  const messages = await parse(request).catch(() => null);
  if (!messages) return fail(400);
  try {
    const store = getStore();
    const id = await digest(ip),
      lease = crypto.randomUUID();
    const limit = Number(process.env["DAILY_CHAT_LIMIT"] || 1000);
    if (!Number.isSafeInteger(limit) || limit < 0) return fail(503);
    const state = await store.acquire(id, lease, limit);
    if (state !== "ok") return fail(state === "limit" ? 429 : 409);
    const abort = new AbortController();
    const signal = AbortSignal.any([abort.signal, request.signal, AbortSignal.timeout(20000)]);
    const encoder = new TextEncoder();
    const body = new ReadableStream<Uint8Array>({
      async start(controller) {
        const send = (frame: Frame) =>
          controller.enqueue(encoder.encode(JSON.stringify(frame) + "\n"));
        try {
          await answer(messages, store, signal, send, id);
        } catch {
          if (!abort.signal.aborted && !request.signal.aborted) send({ error: true });
        } finally {
          await store.release(id, lease).catch(() => {});
          if (!abort.signal.aborted) controller.close();
        }
      },
      cancel() {
        abort.abort();
      },
    });
    return new Response(body, { headers });
  } catch {
    return fail(503);
  }
}
