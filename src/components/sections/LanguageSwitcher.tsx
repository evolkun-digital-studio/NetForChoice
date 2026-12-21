"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { LANGUAGES, type Language } from "@/lib/translate";

type Props = {
  current: Language;
  onSelect: (lang: Language) => void;
  /** "header": dropdown aligned right under the pill. "sheet": full-width bottom sheet (mobile menu). */
  variant?: "header" | "sheet";
  className?: string;
};

export function LanguageSwitcher({ current, onSelect, variant = "header", className }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const options = useRef<(HTMLLIElement | null)[]>([]);
  const listId = useId();

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };

  // Focus the active language when the menu opens.
  useEffect(() => {
    if (!open) return;
    const index = Math.max(
      0,
      LANGUAGES.findIndex((l) => l.gt === current.gt),
    );
    requestAnimationFrame(() => options.current[index]?.focus());
  }, [open, current.gt]);

  // Outside click closes the menu.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!root.current?.contains(target) && !menu.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function pick(lang: Language) {
    close();
    if (lang.gt !== current.gt) onSelect(lang);
  }

  function onMenuKeyDown(event: ReactKeyboardEvent<HTMLUListElement>) {
    const items = options.current.filter(Boolean) as HTMLLIElement[];
    const index = items.indexOf(document.activeElement as HTMLLIElement);
    const focusAt = (i: number) => items[(i + items.length) % items.length]?.focus();
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusAt(index + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusAt(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusAt(0);
        break;
      case "End":
        event.preventDefault();
        focusAt(items.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (index >= 0) pick(LANGUAGES[index]!);
        break;
      case "Escape":
        // Keep Esc from also closing the mobile drawer behind the sheet.
        event.preventDefault();
        event.stopPropagation();
        close();
        break;
      case "Tab":
        close(false);
        break;
    }
  }

  const sheet = variant === "sheet";
  // The sheet is portalled to <body> so it isn't trapped inside the animated mobile drawer.
  const portal = (node: ReactNode) => (sheet ? createPortal(node, document.body) : node);

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`Language: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className="lang-pill notranslate"
        translate="no"
      >
        <Globe className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        <span>{current.code}</span>
        <ChevronDown
          className={cn("h-3 w-3 transition-transform duration-200", open && "rotate-180")}
          strokeWidth={2}
          aria-hidden
        />
      </button>

      {open &&
        portal(
          <div ref={menu}>
            {sheet && (
              <div
                className="fixed inset-0 z-[80] bg-black/30"
                aria-hidden
                onClick={() => close()}
              />
            )}
            <ul
              id={listId}
              role="listbox"
              data-lenis-prevent
              aria-label="Choose language"
              onKeyDown={onMenuKeyDown}
              className={cn(
                "lang-menu notranslate",
                sheet ? "lang-menu--sheet" : "lang-menu--dropdown",
              )}
              translate="no"
            >
              {sheet && <li role="presentation" className="lang-menu__grabber" aria-hidden />}
              {LANGUAGES.map((lang, i) => {
                const active = lang.gt === current.gt;
                return (
                  <li
                    key={lang.gt}
                    ref={(el) => {
                      options.current[i] = el;
                    }}
                    role="option"
                    aria-selected={active}
                    tabIndex={-1}
                    lang={lang.gt}
                    onClick={() => pick(lang)}
                    className="lang-option"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="grid w-4 shrink-0 place-items-center">
                        {active && (
                          <Check className="h-4 w-4 text-[#044DE3]" strokeWidth={2} aria-hidden />
                        )}
                      </span>
                      <span className="truncate">
                        {lang.native}
                        {lang.gt !== "en" && <span className="text-[#64748B]">, {lang.label}</span>}
                      </span>
                    </span>
                    <span className="shrink-0 text-[12px] font-medium text-[#64748B]">
                      {lang.code}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>,
        )}
    </div>
  );
}
