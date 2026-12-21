"use client";

import { useState, type ReactNode } from "react";
import { Check, Minus, Plus, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FadeUp } from "@/components/FadeUp";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export function SectionHead({
  eyebrow,
  title,
  text,
  align = "center",
  className,
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
  className?: string;
  light?: boolean;
}) {
  return (
    <FadeUp
      className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}
    >
      {eyebrow && <p className={cn("eyebrow", light && "text-white/55")}>{eyebrow}</p>}
      <h2 className={cn("display mt-3", light ? "text-white" : "text-ink")}>{title}</h2>
      {text && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            light ? "text-white/65" : "text-muted-foreground",
          )}
        >
          {text}
        </p>
      )}
    </FadeUp>
  );
}

/** Muted span for the second half of a headline — replaces italics. */
export function Soft({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <span className={light ? "text-white/45" : "text-ink/40"}>{children}</span>;
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("flex gap-0.5 text-iris", className)} aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden />
      ))}
    </span>
  );
}

export function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-iris-soft text-iris",
        className,
      )}
    >
      <Icon className="h-[18px] w-[18px]" aria-hidden />
    </span>
  );
}

export function FaqList({
  items,
  columns = 1,
}: {
  items: { q: string; a: string }[];
  columns?: 1 | 2;
}) {
  const half = Math.ceil(items.length / 2);
  const cols = columns === 2 ? [items.slice(0, half), items.slice(half)] : [items];
  return (
    <div className={cn("grid items-start gap-x-10", columns === 2 && "md:grid-cols-2")}>
      {cols.map((col, ci) => (
        <Accordion key={ci} type="single" collapsible>
          {col.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-b border-line">
              <AccordionTrigger className="min-h-16 gap-6 py-5 text-left text-[0.98rem] font-normal text-ink hover:no-underline [&>svg]:text-ink">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pr-10 text-[0.95rem] leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ))}
    </div>
  );
}

/* ---------- Hostinger-style plan comparison table ---------- */
export type Cell = string | boolean;
export type CompareGroup = {
  label: string;
  icon: LucideIcon;
  rows: { label: string; values: Cell[] }[];
};

export function CompareTable({
  plans,
  groups,
  ctaHref = "#footer",
  mobileTabs,
}: {
  plans: { name: string; price: string; cta?: string }[];
  groups: CompareGroup[];
  ctaHref?: string;
  mobileTabs?: { label: string; icon: LucideIcon }[];
}) {
  const [open, setOpen] = useState<Record<string, boolean>>({ [groups[0]?.label ?? ""]: true });
  const [mobilePlan, setMobilePlan] = useState(0);
  const cols = `minmax(180px,1.1fr) repeat(${plans.length}, minmax(0,1fr))`;

  const renderCell = (v: Cell) =>
    v === true ? (
      <Check className="h-4 w-4 text-mint" aria-label="Included" />
    ) : v === false ? (
      <Minus className="h-4 w-4 text-ink/30" aria-label="Not included" />
    ) : (
      <span>{v}</span>
    );

  return (
    <div>
      {/* Mobile: plan switcher */}
      <div role="tablist" aria-label="Plans" className={cn("mb-4 gap-2 md:hidden", mobileTabs ? "grid grid-cols-3" : "flex overflow-x-auto")}>
        {plans.map((p, i) => (
          <button
            key={p.name}
            type="button"
            role="tab"
            aria-selected={mobilePlan === i}
            onClick={() => setMobilePlan(i)}
            className={cn(
              mobileTabs
                ? "flex min-w-0 min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-xl border px-1 py-2 text-[13px] leading-tight transition-colors duration-200"
                : "min-h-10 shrink-0 rounded-full border px-4 text-sm",
              mobileTabs
                ? mobilePlan === i ? "border-iris bg-iris text-white" : "border-transparent bg-mist text-ink"
                : mobilePlan === i ? "border-ink bg-ink text-white" : "border-line text-ink",
            )}
          >
            {mobileTabs?.[i] ? (() => { const Icon = mobileTabs[i].icon; return <><Icon className="h-5 w-5" aria-hidden />{mobileTabs[i].label}</>; })() : p.name}
          </button>
        ))}
      </div>

      <div className={cn("sticky top-16 z-10 border-b border-line bg-white/95 py-5 backdrop-blur", mobileTabs && "static md:sticky")}>
        <div className="hidden gap-4 md:grid" style={{ gridTemplateColumns: cols }}>
          <span />
          {plans.map((p) => (
            <div key={p.name}>
              <p className="text-sm font-medium text-ink">{p.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.price}</p>
              <a
                href={ctaHref}
                className="mt-3 flex min-h-9 items-center justify-center rounded-lg bg-ink text-xs font-medium text-white transition-colors hover:bg-iris"
              >
                {p.cta ?? "Get started"}
              </a>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-4 md:hidden">
          <div>
            <p className="text-sm font-medium">{plans[mobilePlan]?.name}</p>
            <p className="text-sm text-muted-foreground">{plans[mobilePlan]?.price}</p>
          </div>
          <a
            href={ctaHref}
            className="flex min-h-10 items-center rounded-lg bg-ink px-4 text-xs font-medium text-white"
          >
            {plans[mobilePlan]?.cta ?? "Get started"}
          </a>
        </div>
      </div>

      {groups.map((g) => {
        const isOpen = !!open[g.label];
        return (
          <div key={g.label} className="border-b border-line">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen((o) => ({ ...o, [g.label]: !isOpen }))}
              className="flex min-h-14 w-full items-center justify-between px-1 text-left text-sm font-medium text-ink"
            >
              <span className="flex items-center gap-3">
                <g.icon className="h-4 w-4" aria-hidden />
                {g.label}
              </span>
              {isOpen ? (
                <Minus className="h-4 w-4" aria-hidden />
              ) : (
                <Plus className="h-4 w-4" aria-hidden />
              )}
            </button>
            {isOpen && (
              <ul>
                {g.rows.map((r) => (
                  <li
                    key={r.label}
                    className="border-t border-line text-sm transition-colors hover:bg-iris-soft/60"
                  >
                    <div
                      className="hidden min-h-14 items-center gap-4 px-1 md:grid"
                      style={{ gridTemplateColumns: cols }}
                    >
                      <span className="text-ink underline decoration-dotted decoration-ink/30 underline-offset-4">
                        {r.label}
                      </span>
                      {r.values.map((v, i) => (
                        <span key={i} className="text-ink/80">
                          {renderCell(v)}
                        </span>
                      ))}
                    </div>
                    <div className={cn("flex min-h-14 items-center justify-between gap-4 px-1 md:hidden", mobileTabs && "text-base")}>
                      <span className="text-ink">{r.label}</span>
                      <span className="text-right text-ink/80">
                        {renderCell(r.values[mobilePlan] ?? false)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-xs text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
