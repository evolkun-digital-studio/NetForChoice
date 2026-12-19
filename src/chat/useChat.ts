import { useEffect, useRef, useState } from "react";
import { contact, type Frame, type PageLink, type Message } from "./shared";
import { serviceLinks } from "@/components/sections/services/links";

const allowed = new Set<string>([
  contact,
  "/",
  "/edge-datacenters",
  "/ai-gpu-server",
  ...Object.values(serviceLinks),
]);
type Turn = { question: string; answer: string; link?: PageLink; complete?: boolean };
const storage = "nfc.xeno.v1";
function restore(): Turn[] {
  try {
    const data = JSON.parse(sessionStorage.getItem(storage) ?? "[]");
    if (
      Array.isArray(data) &&
      data.every(
        (t) =>
          typeof t?.question === "string" &&
          typeof t.answer === "string" &&
          (!t.link || (allowed.has(t.link.url) && typeof t.link.title === "string")),
      )
    )
      return data.slice(-40);
  } catch {
    /* Storage can be disabled. */
  }
  return [];
}
async function readStream(response: Response, receive: (frame: Frame) => void) {
  if (
    !response.ok ||
    !response.body ||
    !response.headers.get("content-type")?.includes("application/x-ndjson")
  )
    throw Error();
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let pending = "",
    finished = false;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    const lines = (pending + value).split("\n");
    pending = lines.pop()!;
    for (const line of lines) {
      const frame: Frame = JSON.parse(line);
      if ("error" in frame) throw Error();
      if ("done" in frame) finished = true;
      receive(frame);
    }
  }
  if (!finished) throw Error();
}
export function useChat() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "error" | "limit" | "busy">("idle");
  const active = useRef<AbortController | null>(null);
  useEffect(() => {
    setTurns(restore());
    setReady(true);
    const cancel = () => {
      active.current?.abort();
      active.current = null;
      setState("idle");
    };
    window.addEventListener("pagehide", cancel);
    return () => {
      window.removeEventListener("pagehide", cancel);
      active.current?.abort();
    };
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      if (!turns.length) sessionStorage.removeItem(storage);
      else if (state !== "loading") sessionStorage.setItem(storage, JSON.stringify(turns));
    } catch {
      /* Chat still works without storage. */
    }
  }, [turns, state, ready]);
  function stop() {
    active.current?.abort();
    active.current = null;
    setState("idle");
    setTurns((list) => list.filter((t) => t.answer || t.complete));
  }
  function clear() {
    stop();
    setTurns([]);
  }
  async function ask(question: string, retry = false) {
    question = question.trim();
    if (active.current || !question || question.length > 500) return;
    const controller = new AbortController();
    active.current = controller;
    const past = (retry ? turns.slice(0, -1) : turns).slice(-39);
    const messages: Message[] = past
      .filter((t) => t.complete)
      .slice(-2)
      .flatMap((t) => [
        { role: "user" as const, content: t.question },
        { role: "assistant" as const, content: t.answer },
      ]);
    messages.push({ role: "user", content: question });
    let current: Turn = { question, answer: "" };
    setTurns([...past, current]);
    setState("loading");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages }),
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      if (response.status === 429 || response.status === 409) {
        setState(response.status === 429 ? "limit" : "busy");
        return;
      }
      await readStream(response, (frame) => {
        if (controller.signal.aborted) return;
        if ("delta" in frame) current = { ...current, answer: current.answer + frame.delta };
        if ("done" in frame) {
          current = { ...current, complete: true };
          if (frame.link && allowed.has(frame.link.url) && frame.link.url !== contact)
            current.link = frame.link;
        }
        setTurns([...past, current]);
      });
      if (!controller.signal.aborted) setState("idle");
    } catch {
      if (!controller.signal.aborted) {
        setState("error");
        controller.abort();
      }
    } finally {
      if (active.current === controller) active.current = null;
    }
  }
  return { turns, state, ask, stop, clear };
}
