"use client";

import {
  ArrowRight,
  Building2,
  Check,
  Server,
  Router,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { IconTile, SectionHead } from "../shared";

export type SignatureContent = { title: string } & (
  | { kind: "split"; rows: [string, ...string[]][] }
  | { kind: "audit" | "monitor"; rows: [string, string, string][] }
  | { kind: "map"; sites: [string, string, string]; labels: [string, string] }
  | { kind: "flow"; steps: { icon: LucideIcon; name: string; detail: string }[] }
);

const traces = [
  "0,20 12,16 21,19 32,9 46,15 58,13 70,17 78,12 88,15 100,10",
  "0,24 15,22 20,20 33,21 41,17 54,18 65,12 74,15 88,7 100,4",
  "0,18 9,20 17,13 26,17 34,16 47,10 52,14 65,10 78,18 90,15 100,17",
];

function Diagram({ data }: { data: SignatureContent }) {
  switch (data.kind) {
    case "split":
      return (
        <div className="grid divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {data.rows.map(([label, ...points], i) => (
            <div key={label} className={i ? "bg-iris-soft p-8" : "p-8"}>
              <h3>{label}</h3>
              <ul className="mt-6 space-y-4">
                {points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Check className="size-5 shrink-0 text-iris" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "audit":
      return (
        <dl className="divide-y">
          {data.rows.map(([rank, area, action]) => (
            <div className="grid items-center gap-3 p-6 sm:grid-cols-4" key={rank}>
              <dt className="flex items-center gap-2 font-medium">
                <span
                  className={
                    rank === "High"
                      ? "text-destructive"
                      : rank === "Medium"
                        ? "text-iris"
                        : "text-muted-foreground"
                  }
                  aria-hidden
                >
                  ●
                </span>
                {rank}
              </dt>
              <dd>{area}</dd>
              <dd className="text-muted-foreground sm:col-span-2">{action}</dd>
            </div>
          ))}
        </dl>
      );
    case "monitor":
      return (
        <ul className="divide-y">
          {data.rows.map(([name, status, metric], i) => (
            <li className="grid grid-cols-2 items-center gap-4 p-6 sm:grid-cols-3" key={name}>
              <div>
                <h3>{name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{metric}</p>
              </div>
              <svg aria-hidden viewBox="0 0 100 30" className="w-full max-w-40 text-iris">
                <polyline fill="none" stroke="currentColor" strokeWidth="1.5" points={traces[i]} />
              </svg>
              <span className="col-span-2 flex items-center gap-2 text-sm sm:col-span-1 sm:justify-end">
                {i === 1 ? (
                  <TriangleAlert className="size-5 text-destructive" aria-hidden />
                ) : (
                  <Check className="size-5 text-iris" aria-hidden />
                )}
                {status}
              </span>
            </li>
          ))}
        </ul>
      );
    case "map":
      return (
        <figure className="p-6 sm:p-10">
          <div className="relative isolate mx-auto grid max-w-xl grid-cols-3 gap-y-16 text-center text-sm">
            <svg
              viewBox="0 0 300 200"
              preserveAspectRatio="none"
              aria-hidden
              className="absolute inset-0 -z-10 size-full fill-none text-iris"
            >
              <path
                d="M50 30H250"
                className="stroke-destructive"
                strokeDasharray="5 5"
                strokeWidth="2"
              />
              <path
                d="M50 30L150 160 250 30m-16 4 16-4 1 16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            {[Building2, Server, Router].map((Icon, i) => (
              <div
                key={data.sites[i]}
                className={["col-start-1", "col-start-3", "col-start-2 row-start-2"][i]}
              >
                <span className="mx-auto grid size-14 place-items-center rounded-2xl border bg-white text-iris shadow-soft">
                  <Icon aria-hidden />
                </span>
                <span className="bg-white">{data.sites[i]}</span>
              </div>
            ))}
            <span className="col-start-2 row-start-1 self-start bg-white text-xs">
              <TriangleAlert aria-hidden className="mx-auto mb-1 text-destructive" />
              {data.labels[0]}
            </span>
          </div>
          <figcaption className="mt-6 text-center font-medium text-iris">
            {data.labels[1]}
          </figcaption>
        </figure>
      );
    case "flow":
      return (
        <ol className="grid gap-8 p-6 sm:p-8 lg:auto-cols-fr lg:grid-flow-col">
          {data.steps.map(({ icon, name, detail }, i) => (
            <li className="relative" key={name}>
              <IconTile icon={icon} />
              <h3 className="mt-4">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              {i < data.steps.length - 1 && (
                <ArrowRight
                  aria-hidden
                  className="absolute -bottom-6 left-0 size-5 rotate-90 text-iris lg:top-3 lg:right-0 lg:left-auto lg:rotate-0"
                />
              )}
            </li>
          ))}
        </ol>
      );
  }
}

export function Signature({ data }: { data: SignatureContent }) {
  const label =
    data.kind === "monitor" ? "Sample view" : data.kind === "audit" ? "Sample report" : "";
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="container-x">
        <SectionHead title={data.title} eyebrow={label} />
        <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl border bg-white shadow-soft">
          <Diagram data={data} />
        </div>
      </div>
    </section>
  );
}
