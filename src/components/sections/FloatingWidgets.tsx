"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Square, X } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { AskLauncher } from "./AskLauncher";
import { useChat } from "@/chat/useChat";
import { allowsServiceLink, contact, suggestions } from "@/chat/shared";

function plainText(text: string) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/(?:https?:\/\/|www\.)\S+|\b[\w.-]+\.[a-z]{2,}(?:\/\S*)?|(?:^|\s)\/[\w-]+\S*/gi, "")
    .trimEnd()
    .replace(/:\s*$/, ".");
}

export function FloatingWidgets() {
  const [value, setValue] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const { turns, state, ask, stop, clear } = useChat();
  const loading = state === "loading";
  const latest = turns.at(-1);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const history = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const node = root.current,
      viewport = window.visualViewport;
    if (!node || !viewport || !open) return;
    const update = () => {
      node.style.setProperty(
        "--keyboard",
        Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) + "px",
      );
      node.style.setProperty("--visible", viewport.height + "px");
    };
    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      node.style.removeProperty("--keyboard");
      node.style.removeProperty("--visible");
    };
  }, [open]);
  useEffect(() => {
    if (history.current) history.current.scrollTop = history.current.scrollHeight;
  }, [turns, state, open]);
  function close(minimize = false) {
    stop();
    setOpen(false);
    setCollapsed(minimize);
    requestAnimationFrame(() => (minimize ? launcher : closeButton).current?.focus());
  }
  function submit(q: string, retry = false) {
    if (loading || !q.trim()) return;
    setValue("");
    setOpen(true);
    input.current?.focus();
    void ask(q, retry);
  }
  return (
    <div
      id="ask"
      ref={root}
      style={{ bottom: "calc(var(--keyboard, 0px) + max(16px, env(safe-area-inset-bottom)))" }}
      className="pointer-events-none fixed inset-x-0 z-[70] flex justify-center px-4 motion-reduce:[&_*]:transition-none"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          e.stopPropagation();
          close();
        }
      }}
    >
      {collapsed ? (
        <AskLauncher
          ref={launcher}
          onOpen={() => {
            setCollapsed(false);
            setOpen(true);
            requestAnimationFrame(() => input.current?.focus());
          }}
        />
      ) : (
        <div className="pointer-events-auto relative w-full max-w-[576px]">
          {open && (
            <section
              id="assistant-panel"
              aria-label="Ask Xeno"
              style={{ maxHeight: "min(60dvh, calc(var(--visible, 100dvh) - 112px))" }}
              className="absolute inset-x-0 bottom-full mb-3 flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-lift"
            >
              <div className="flex shrink-0 items-center gap-2 border-b px-4 py-2">
                <p className="mr-auto text-base font-medium">
                  Ask <span translate="no">Xeno</span>
                </p>
                <button
                  type="button"
                  className="min-h-10 text-xs text-muted-foreground hover:text-iris"
                  onClick={() => {
                    clear();
                    setValue("");
                    input.current?.focus();
                  }}
                >
                  Clear chat
                </button>
                <button
                  type="button"
                  onClick={() => close()}
                  aria-label="Close conversation"
                  className="grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-mist hover:text-ink"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
              <div
                ref={history}
                data-lenis-prevent
                className="min-h-0 overflow-y-auto overscroll-contain px-5 py-4"
                tabIndex={0}
                aria-label="Chat history"
                role="region"
              >
                {!turns.length && (
                  <>
                    <p className="text-sm leading-relaxed">
                      Hi, I’m Xeno. How can I help you with NetForChoice?
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2" aria-label="Suggested questions">
                      {suggestions.map((q) => (
                        <button
                          type="button"
                          key={q}
                          onClick={() => submit(q)}
                          className="min-h-10 rounded-2xl border border-line bg-mist px-3 py-2 text-left text-xs text-ink transition-colors hover:border-iris hover:bg-iris-soft"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                <div
                  role="log"
                  aria-label="Conversation"
                  aria-live="polite"
                  aria-busy={loading}
                  className="space-y-5"
                >
                  {turns.map((t, i) => (
                    <div
                      key={i}
                      className="space-y-3 text-sm leading-relaxed [overflow-wrap:anywhere]"
                    >
                      <p className="ml-8 rounded-2xl rounded-br-sm bg-ink px-4 py-3 whitespace-pre-wrap text-white">
                        <span className="sr-only">You: </span>
                        {t.question}
                      </p>
                      {t.answer && (
                        <div className="mr-4 rounded-2xl rounded-bl-sm bg-mist px-4 py-4 text-ink">
                          <p className="whitespace-pre-wrap">
                            <span className="sr-only">Xeno: </span>
                            {plainText(t.answer)}
                          </p>
                          {t.link && allowsServiceLink(t.answer) && (
                            <a
                              href={t.link.url}
                              className="mt-2 inline-flex min-h-10 items-center gap-2 text-sm text-iris hover:underline"
                            >
                              {t.link.title}
                              <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div role="status" className="text-sm">
                  {loading && !latest?.answer && (
                    <p className="mt-3 text-muted-foreground motion-safe:animate-pulse">
                      Xeno is typing…
                    </p>
                  )}
                  {state === "limit" && (
                    <p className="mt-3">
                      Chat limit reached. Please try again later or contact our team.
                    </p>
                  )}
                  {(state === "error" || state === "busy") && latest && (
                    <p className="mt-3">
                      {state === "busy"
                        ? "Another chat request is in progress."
                        : !latest.answer && "I couldn’t finish that answer."}{" "}
                      <button
                        type="button"
                        className="min-h-10 text-iris underline"
                        onClick={() => submit(latest.question, true)}
                      >
                        Retry
                      </button>
                    </p>
                  )}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3 border-t px-4 py-2 text-xs">
                <p className="text-muted-foreground">
                  AI answers can be wrong. Please confirm details with our team.
                </p>
                <a
                  href={contact}
                  className="ml-auto inline-flex min-h-10 shrink-0 items-center gap-1 text-iris hover:underline"
                >
                  Talk to an Expert
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              </div>
            </section>
          )}
          <div className="flex items-center gap-3">
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                if (!loading) submit(value);
              }}
              className="flex h-[60px] min-w-0 flex-1 items-center gap-2 rounded-full border border-iris/40 bg-white pl-4 pr-2 shadow-soft"
            >
              <label htmlFor="ask-input" className="sr-only">
                Ask {BRAND.name} a question
              </label>
              <textarea
                ref={input}
                id="ask-input"
                value={value}
                rows={value.includes("\n") ? 2 : 1}
                maxLength={500}
                onFocus={() => setOpen(true)}
                onClick={() => setOpen(true)}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    submit(value);
                  }
                }}
                placeholder={`Ask ${BRAND.name} anything...`}
                className="min-w-0 flex-1 resize-none bg-transparent text-sm text-ink outline-none placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-iris sm:text-base"
              />
              <button
                type={loading ? "button" : "submit"}
                disabled={!loading && !value.trim()}
                onClick={(e) => {
                  if (loading) {
                    e.preventDefault();
                    stop();
                    input.current?.focus();
                  }
                }}
                aria-label={loading ? "Stop" : "Send question"}
                aria-expanded={open}
                aria-controls={open ? "assistant-panel" : undefined}
                className="grid size-11 shrink-0 place-items-center rounded-full bg-iris text-white transition-colors enabled:hover:bg-ink"
              >
                {loading ? (
                  <Square className="size-4 fill-current" aria-hidden />
                ) : (
                  <ArrowUp className="size-5" aria-hidden />
                )}
              </button>
            </form>
            <button
              ref={closeButton}
              type="button"
              onClick={() => close(true)}
              aria-label="Minimize assistant"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-iris"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
