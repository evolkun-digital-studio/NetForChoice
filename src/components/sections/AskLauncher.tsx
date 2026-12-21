"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "ask-launcher-position";
const EDGE = 16;
const DRAG_THRESHOLD = 5;

type Side = "left" | "right";
type Saved = { side: Side; top: number };
type Placement = { left: number; top: number };

function readSaved(): Saved | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Saved>;
    if ((parsed.side === "left" || parsed.side === "right") && typeof parsed.top === "number") {
      return { side: parsed.side, top: parsed.top };
    }
  } catch {
    /* storage unavailable or corrupt: fall back to default placement */
  }
  return null;
}

function writeSaved(value: Saved) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* storage unavailable: position just won't persist */
  }
}

/** Vertical bounds: 16px from the viewport edges and never under the fixed header. */
function clampTop(top: number, height: number) {
  const header = document.querySelector("header");
  const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
  const min = Math.max(EDGE, headerBottom + EDGE);
  const max = window.innerHeight - height - EDGE;
  return Math.min(Math.max(top, min), Math.max(min, max));
}

function edgeLeft(side: Side, width: number) {
  return side === "left" ? EDGE : window.innerWidth - width - EDGE;
}

type Props = { onOpen: () => void };

/** Floating "Ask Xeno" button: click/Enter/Space opens chat; mouse/touch drag repositions it. */
export const AskLauncher = forwardRef<HTMLButtonElement, Props>(function AskLauncher(
  { onOpen },
  ref,
) {
  const button = useRef<HTMLButtonElement>(null);
  useImperativeHandle(ref, () => button.current as HTMLButtonElement);

  const [saved, setSaved] = useState<Saved | null>(null);
  const [placement, setPlacement] = useState<Placement | null>(null);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{
    id: number;
    startX: number;
    startY: number;
    offX: number;
    offY: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);

  const place = useCallback((value: Saved) => {
    const el = button.current;
    if (!el) return;
    const top = clampTop(value.top, el.offsetHeight);
    setPlacement({ left: edgeLeft(value.side, el.offsetWidth), top });
    return top;
  }, []);

  // Restore saved position after mount (localStorage is client-only).
  useEffect(() => {
    const value = readSaved();
    if (value) {
      setSaved(value);
      place(value);
    }
  }, [place]);

  // Re-clamp inside the viewport on resize (also covers the mobile icon-only size change).
  useEffect(() => {
    if (!saved) return;
    const onResize = () => place(saved);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [saved, place]);

  function onPointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offX: event.clientX - rect.left,
      offY: event.clientY - rect.top,
      moved: false,
    };
    suppressClick.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    if (!state.moved) {
      if (Math.hypot(event.clientX - state.startX, event.clientY - state.startY) < DRAG_THRESHOLD)
        return;
      state.moved = true;
      setDragging(true);
    }
    const el = event.currentTarget;
    const maxLeft = window.innerWidth - el.offsetWidth - EDGE;
    setPlacement({
      left: Math.min(Math.max(event.clientX - state.offX, EDGE), Math.max(EDGE, maxLeft)),
      top: clampTop(event.clientY - state.offY, el.offsetHeight),
    });
  }

  function endDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (!state.moved) return;
    suppressClick.current = true;
    // Clear after the trailing click (if any) so a later keyboard press isn't swallowed.
    window.setTimeout(() => {
      suppressClick.current = false;
    }, 0);
    setDragging(false);
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const side: Side = rect.left + rect.width / 2 < window.innerWidth / 2 ? "left" : "right";
    const top = clampTop(rect.top, el.offsetHeight);
    const next = { side, top };
    setSaved(next);
    setPlacement({ left: edgeLeft(side, el.offsetWidth), top });
    writeSaved(next);
  }

  return (
    <button
      ref={button}
      type="button"
      aria-label="Ask Xeno, NetForChoice assistant"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClick={() => {
        // A drag ends with a click event; only treat near-stationary presses (and keyboard) as opens.
        if (suppressClick.current) {
          suppressClick.current = false;
          return;
        }
        onOpen();
      }}
      style={placement ? { left: placement.left, top: placement.top } : undefined}
      className={cn(
        "ask-launcher pointer-events-auto",
        placement && "is-placed",
        dragging && "is-dragging",
      )}
    >
      <MessageCircle size={16} strokeWidth={1.75} absoluteStrokeWidth aria-hidden />
      <span className="ask-launcher__label">
        Ask{" "}
        <span className="notranslate" translate="no">
          Xeno
        </span>
      </span>
    </button>
  );
});
