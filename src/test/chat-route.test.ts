// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ headers: vi.fn(), handleChat: vi.fn() }));
vi.mock("next/headers", () => ({ headers: mocks.headers }));
vi.mock("@/chat/handler.server", () => ({ handleChat: mocks.handleChat }));
import { POST } from "../../app/api/chat/route";
const origin = "https://www.netforchoice.com";
function request(extra: Record<string, string> = {}) {
  return new Request(origin + "/api/chat", {
    method: "POST",
    headers: { origin, "content-type": "application/json", ...extra },
    body: '{"messages":[{"role":"user","content":"Hello"}]}',
  });
}
beforeEach(() => {
  vi.stubEnv("CHAT_ORIGIN", origin);
  vi.stubEnv("CHAT_IP_HEADER", "");
  mocks.handleChat.mockReset();
  mocks.headers.mockReset();
  mocks.handleChat.mockResolvedValue(new Response("unchanged", { status: 429 }));
});
afterEach(() => vi.unstubAllEnvs());
describe("Next chat transport", () => {
  it.each([
    [{ "x-forwarded-for": "192.0.2.1, 192.0.2.2", "x-real-ip": "192.0.2.3" }, "192.0.2.1"],
    [{ "x-real-ip": "192.0.2.3" }, "192.0.2.3"],
    [{}, undefined],
  ])("resolves proxy headers and preserves handler responses", async (input, ip) => {
    mocks.headers.mockResolvedValue(new Headers(input));
    const r = await POST(request());
    expect(mocks.handleChat).toHaveBeenCalledWith(expect.any(Request), ip);
    expect(r.status).toBe(429);
    expect(await r.text()).toBe("unchanged");
    expect(r.headers.has("content-encoding")).toBe(false);
  });
  it("prefers the configured proxy header", async () => {
    vi.stubEnv("CHAT_IP_HEADER", "cf-connecting-ip");
    const input = { "cf-connecting-ip": "192.0.2.4", "x-forwarded-for": "192.0.2.5" };
    mocks.headers.mockResolvedValue(new Headers(input));
    await POST(request(input));
    expect(mocks.handleChat).toHaveBeenCalledWith(expect.any(Request), "192.0.2.4");
  });
  it("supplies the fallback to the unchanged trusted-header handler", async () => {
    vi.stubEnv("CHAT_IP_HEADER", "cf-connecting-ip");
    mocks.headers.mockResolvedValue(new Headers({ "x-real-ip": "192.0.2.6" }));
    await POST(request());
    const passed = mocks.handleChat.mock.calls[0]![0] as Request;
    expect(passed.headers.get("cf-connecting-ip")).toBe("192.0.2.6");
    expect(await passed.json()).toEqual({ messages: [{ role: "user", content: "Hello" }] });
  });
  it("rejects cross-origin writes before invoking the handler", async () => {
    expect((await POST(request({ origin: "https://example.com" }))).status).toBe(403);
    expect(mocks.handleChat).not.toHaveBeenCalled();
  });
  it("contains unexpected handler failures", async () => {
    mocks.headers.mockResolvedValue(new Headers());
    mocks.handleChat.mockRejectedValue(Error("unavailable"));
    expect((await POST(request())).status).toBe(503);
  });
});
