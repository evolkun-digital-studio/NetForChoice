import { headers } from "next/headers";
import { handleChat } from "@/chat/handler.server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
async function requestIP() {
  const h = await headers();
  const trusted = process.env["CHAT_IP_HEADER"];
  return (
    (trusted ? h.get(trusted)?.trim() : undefined) ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip")?.trim() ||
    undefined
  );
}
export async function POST(request: Request) {
  // Never compress response bodies or set content-encoding: hosting compresses at the edge.
  try {
    const url = new URL(request.url);
    const local =
      process.env["NODE_ENV"] === "development" &&
      ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    const origin =
      process.env["CHAT_ORIGIN"] || (local ? url.origin : "https://www.netforchoice.com");
    if (request.headers.get("origin") !== origin || url.origin !== origin)
      return new Response(null, { status: 403 });
    const ip = await requestIP();
    const trusted = process.env["CHAT_IP_HEADER"];
    // The unchanged handler checks the configured header itself. Supply the resolved
    // fallback there as well when the configured header is absent.
    if (trusted && !request.headers.get(trusted) && ip) {
      const normalized = new Headers(request.headers);
      normalized.set(trusted, ip);
      request = new Request(request, { headers: normalized });
    }
    return await handleChat(request, ip);
  } catch {
    return new Response(null, { status: 503 });
  }
}
