"use client";

import { useState } from "react";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { currency, customPlan, OS_FAMILIES, PLAN_CATEGORIES, planCost } from "./server-plans";

const seg = "min-h-10 flex-1 whitespace-nowrap rounded-full px-4 text-sm transition-colors";
const input =
  "h-10 w-full min-w-0 rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-ink";

export function ServerOptions({
  location,
  quantity,
  setQuantity,
}: {
  location: string;
  quantity: number;
  setQuantity: (v: number) => void;
}) {
  const [family, setFamily] = useState<keyof typeof OS_FAMILIES>("Linux");
  const [image, setImage] = useState("Rocky Linux");
  const [version, setVersion] = useState("8.8");
  const [category, setCategory] = useState<keyof typeof PLAN_CATEGORIES>("General");
  const [selected, setSelected] = useState("GP-Small");
  const [cpu, setCpu] = useState(0);
  const [ram, setRam] = useState(0);
  const list = PLAN_CATEGORIES[category];
  const plan =
    selected === "Custom Plan"
      ? customPlan(cpu, ram)
      : (list.find((p) => p.name === selected) ?? list[0]);
  if (!plan) return null;
  const cost = planCost(plan, quantity);

  return (
    <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-w-0 p-5 sm:p-8">
        <Step
          n={2}
          title="Choose image"
          text="Pick an operating system to install on your server."
        />
        <div
          role="tablist"
          aria-label="Operating system family"
          className="mt-5 inline-flex rounded-full border border-line bg-mist p-1"
        >
          {(Object.keys(OS_FAMILIES) as (keyof typeof OS_FAMILIES)[]).map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={family === f}
              onClick={() => setFamily(f)}
              className={cn(seg, family === f ? "bg-white text-ink shadow-soft" : "text-ink/60")}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {OS_FAMILIES[family].map((os) => (
            <div
              key={os.name}
              className={cn(
                "rounded-xl border p-3 transition-colors",
                image === os.name ? "border-ink bg-white" : "border-line bg-white/60",
              )}
            >
              <button
                type="button"
                onClick={() => {
                  setImage(os.name);
                  setVersion(os.versions[0] ?? "");
                }}
                className="mb-3 flex min-h-10 w-full items-center gap-3 text-left text-sm text-ink"
              >
                <span
                  className={cn(
                    "grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs",
                    image === os.name ? "bg-ink text-white" : "bg-mist text-ink",
                  )}
                  aria-hidden
                >
                  {os.glyph}
                </span>
                {os.name}
              </button>
              <select
                aria-label={`${os.name} version`}
                value={image === os.name ? version : ""}
                onChange={(e) => {
                  setImage(os.name);
                  setVersion(e.target.value);
                }}
                className={input}
              >
                <option value="" disabled>
                  Select version
                </option>
                {os.versions.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Step
            n={3}
            title="Compute offering"
            text="Choose CPU and memory. The cost updates as you select."
          />
        </div>
        <div
          role="tablist"
          aria-label="Compute offering"
          className="mt-5 flex overflow-x-auto rounded-full border border-line bg-mist p-1 sm:inline-flex"
        >
          {(Object.keys(PLAN_CATEGORIES) as (keyof typeof PLAN_CATEGORIES)[]).map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={category === c}
              onClick={() => {
                setCategory(c);
                setSelected(PLAN_CATEGORIES[c][0]?.name ?? "Custom Plan");
              }}
              className={cn(seg, category === c ? "bg-white text-ink shadow-soft" : "text-ink/60")}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-5 max-h-[420px] overflow-y-auto rounded-xl border border-line bg-white">
          <div className="sticky top-0 z-10 hidden grid-cols-[1.2fr_.7fr_.7fr_1fr_1.1fr] gap-3 border-b border-line bg-mist px-4 py-3 text-xs text-muted-foreground md:grid">
            <span>Plan</span>
            <span>vCPU</span>
            <span>Memory</span>
            <span>Hourly</span>
            <span>Monthly</span>
          </div>
          <div
            className={cn(
              "grid gap-3 border-b border-line p-4 md:grid-cols-[1.2fr_.7fr_.7fr_1fr_1.1fr] md:items-center",
              selected === "Custom Plan" && "bg-iris-soft",
            )}
          >
            <button
              type="button"
              aria-pressed={selected === "Custom Plan"}
              onClick={() => setSelected("Custom Plan")}
              className="min-h-10 text-left text-sm text-ink"
            >
              Custom plan
            </button>
            <input
              type="number"
              aria-label="Custom CPU"
              min={0}
              placeholder="vCPU"
              value={cpu || ""}
              className={input}
              onChange={(e) => {
                setCpu(Math.max(0, Number(e.target.value)));
                setSelected("Custom Plan");
              }}
            />
            <input
              type="number"
              aria-label="Custom memory"
              min={0}
              placeholder="GB"
              value={ram || ""}
              className={input}
              onChange={(e) => {
                setRam(Math.max(0, Number(e.target.value)));
                setSelected("Custom Plan");
              }}
            />
            <span className="text-xs text-ink">
              {currency(customPlan(cpu, ram).hourly)}
              <span className="text-muted-foreground"> /hr</span>
            </span>
            <span className="text-xs text-ink">
              {currency(customPlan(cpu, ram).monthly)}
              <span className="text-muted-foreground"> /mo</span>
            </span>
          </div>
          {list.map((p) => (
            <button
              key={p.name}
              type="button"
              aria-pressed={selected === p.name}
              onClick={() => setSelected(p.name)}
              className={cn(
                "relative grid min-h-14 w-full grid-cols-2 gap-2 border-b border-line px-4 py-3 text-left text-sm transition-colors last:border-b-0 md:grid-cols-[1.2fr_.7fr_.7fr_1fr_1.1fr] md:items-center md:gap-3",
                selected === p.name ? "bg-iris-soft" : "hover:bg-mist",
              )}
            >
              <span className="flex items-center gap-2 text-ink">
                {selected === p.name && <Check className="h-4 w-4 text-iris" aria-hidden />}
                {p.name}
              </span>
              <span className="text-ink/80">{p.cpu} vCPU</span>
              <span className="text-ink/80">{p.ram} GB</span>
              <span className="text-xs text-ink/80">{currency(p.hourly)} /hr</span>
              <span className="text-xs text-ink">{currency(p.monthly)} /mo</span>
            </button>
          ))}
        </div>
      </div>

      <aside className="min-w-0 border-t border-line bg-mist/60 p-5 sm:p-8 lg:border-l lg:border-t-0">
        <p className="text-sm text-ink">Instance quantity</p>
        <div className="mt-3 flex items-center gap-2">
          <Button
            variant="line"
            size="icon"
            className="h-10 w-10"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Minus />
          </Button>
          <span
            className="flex h-10 flex-1 items-center justify-center rounded-lg border border-line bg-white text-sm"
            aria-live="polite"
          >
            {quantity}
          </span>
          <Button
            variant="line"
            size="icon"
            className="h-10 w-10"
            aria-label="Increase quantity"
            onClick={() => setQuantity(quantity + 1)}
          >
            <Plus />
          </Button>
        </div>
        <h3 className="mt-8 text-lg text-ink">Cost summary</h3>
        <dl className="mt-4 space-y-3 text-sm">
          {[
            ["Location", location],
            ["Image", `${image} ${version}`],
            ["Plan", `${plan.name} · ${plan.cpu} vCPU, ${plan.ram} GB`],
            ["Original price", currency(cost.original)],
            ["Launch discount −15%", `−${currency(cost.discount)}`],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{k}</dt>
              <dd
                className={cn(
                  "max-w-[62%] break-words text-right text-ink",
                  k === "Original price" && "text-muted-foreground line-through",
                )}
              >
                {v}
              </dd>
            </div>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <dt className="text-ink">Total / month</dt>
            <dd
              data-testid="server-total"
              className="text-2xl font-light tracking-tight text-ink"
              aria-live="polite"
            >
              {currency(cost.total)}
            </dd>
          </div>
        </dl>
        <p className="mt-1 text-right text-xs text-muted-foreground">
          {currency(cost.hourly)}/hr effective
        </p>
        <div className="mt-6 rounded-xl border border-line bg-white p-4">
          <p className="text-sm text-ink">Compared with large public clouds</p>
          <ul className="mt-3 space-y-2 text-xs">
            {[
              ["Cloud A", "58%"],
              ["Cloud B", "52%"],
              ["Cloud C", "47%"],
            ].map(([n, s]) => (
              <li key={n} className="flex justify-between">
                <span className="text-muted-foreground">vs. {n}</span>
                <span className="text-mint">save up to {s}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] text-muted-foreground">
            *Illustrative figures for the pitch.
          </p>
        </div>
        <Button asChild variant="ink" size="xl" className="mt-6 w-full">
          <a href="#footer">
            Deploy now <ArrowRight />
          </a>
        </Button>
      </aside>
    </div>
  );
}

export function Step({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-xs text-white">
        {n}
      </span>
      <div>
        <h3 className="text-lg text-ink">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}
