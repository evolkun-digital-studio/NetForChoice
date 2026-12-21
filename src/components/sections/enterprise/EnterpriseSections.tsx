"use client";

import type { ReactNode } from "react";
import { ArrowRight, Award, Check, ChevronRight, Plus, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FadeUp } from "@/components/FadeUp";
import { SectionHead, IconTile, Stars } from "../shared";
import type { cyberSecurity } from "./cyber-security";

type Content = typeof cyberSecurity;
type Heading = { title: string; eyebrow?: string; text?: string };
type Collection = Heading & { items: { name: string; detail: string; href?: string }[] };
const contact = "https://www.netforchoice.com/contact.php";

function Actions({ labels, light = false }: { labels: string[]; light?: boolean }) {
  return (
    <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row">
      {labels.map((label, i) => (
        <Button
          key={label}
          asChild
          size="xl"
          variant={light ? (i ? "lineLight" : "white") : i ? "line" : "ink"}
        >
          <a href={contact}>
            {label}
            {!i && <ArrowRight aria-hidden />}
          </a>
        </Button>
      ))}
    </div>
  );
}
function Points({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {items.map((p) => (
        <li key={p} className="flex items-center gap-2">
          <Check className="size-4 shrink-0 text-mint" aria-hidden />
          {p}
        </li>
      ))}
    </ul>
  );
}
export function EnterpriseHero({ hero, children }: { hero: Content["hero"]; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-16">
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative pt-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
          <a className="text-muted-foreground hover:text-ink" href="/">
            Home
          </a>
          <ChevronRight className="size-3.5" aria-hidden />
          <span aria-current="page">{hero.name}</span>
        </nav>
        <div className="grid items-center gap-12 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-16">
          <div>
            <p className="eyebrow">Enterprise Services</p>
            <h1 className="enterprise-title mt-4 text-balance">{hero.title}</h1>
            <p className="mt-6 max-w-xl leading-relaxed text-ink/80 sm:text-lg">{hero.intro}</p>
            <Actions labels={hero.actions} />
            <Points items={hero.facts} />
          </div>
          <FadeUp delay={0.1} className="mx-auto w-full max-w-xl">
            {children}
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
export function Stats({ items }: { items: string[][] }) {
  return (
    <div className="border-y border-line bg-mist">
      <dl className="container-x grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4 md:divide-x">
        {items.map(([value, label]) => (
          <div key={value} className="flex flex-col-reverse justify-end px-3 text-center">
            <dt className="mt-2 text-sm text-muted-foreground">{label}</dt>
            <dd className="heading">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
export function Features({ data, icons }: { data: Collection; icons: LucideIcon[] }) {
  return (
    <section className="container-x py-20 lg:py-28">
      <SectionHead {...data} />
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map(({ name, detail, href }, i) => (
          <li
            key={name}
            className="rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink"
          >
            <IconTile icon={icons[i]!} />
            <h3 className="mt-6 text-xl">
              {href ? (
                <a href={href} className="text-iris hover:underline">
                  {name}
                </a>
              ) : (
                name
              )}
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
export function Options({ data }: { data: Content["options"] }) {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="container-x">
        <SectionHead {...data} />
        <Tabs
          defaultValue={data.items[0]!.name}
          orientation="vertical"
          className="mx-auto mt-10 grid max-w-4xl gap-6 rounded-3xl border border-line bg-white p-6 shadow-soft md:grid-cols-[1fr_1.1fr] sm:p-8"
        >
          <TabsList
            aria-label={data.title}
            className="h-auto flex-col items-stretch gap-1 bg-white"
          >
            {data.items.map(({ name }) => (
              <TabsTrigger
                key={name}
                value={name}
                className="min-h-12 justify-between whitespace-normal rounded-xl text-left text-ink hover:text-iris data-[state=active]:bg-mist data-[state=active]:text-iris data-[state=active]:shadow-none"
              >
                {name}
                <ChevronRight className="size-4" />
              </TabsTrigger>
            ))}
          </TabsList>
          {data.items.map(({ name, detail, best }) => (
            <TabsContent key={name} value={name} className="mt-0 self-center md:border-l md:pl-8">
              <h3>{name}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{detail}</p>
              <p className="mt-6 text-sm font-medium text-iris">{best}</p>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
export function Process({ data }: { data: Collection }) {
  return (
    <section className="container-x py-20 lg:py-28">
      <SectionHead {...data} align="left" />
      <ol
        className={`mt-12 ml-5 grid gap-y-10 sm:ml-0 ${data.items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3 lg:grid-cols-6"}`}
      >
        {data.items.map(({ name, detail }, i) => (
          <li key={name} className="border-l pl-5 sm:border-l-0 sm:border-t sm:pr-6 sm:pl-0">
            <span className="-ml-10 grid size-10 place-items-center rounded-full bg-iris-soft text-sm text-iris sm:-mt-5 sm:ml-0">
              0{i + 1}
            </span>
            <h3 className="mt-4 text-lg">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function DetailList({ data, checks = false }: { data: Collection; checks?: boolean }) {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_2fr]">
        <SectionHead {...data} align="left" />
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {data.items.map(({ name, detail }) => (
            <li key={name} className="flex gap-3 border-t py-5">
              {checks && <Check className="size-5 shrink-0 text-iris" aria-hidden />}
              <div>
                <h3 className="text-lg font-normal">{name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export function Why({ data }: { data: Content["why"] }) {
  return (
    <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
      <div>
        <SectionHead {...data} align="left" />
        {data.paragraphs.map((p) => (
          <p className="mt-4 leading-relaxed text-muted-foreground" key={p}>
            {p}
          </p>
        ))}
        <Actions labels={[data.cta]} />
      </div>
      <ul className="divide-y rounded-3xl border px-8 py-5 shadow-soft">
        {data.points.map((p) => (
          <li key={p} className="flex items-center gap-3 py-5">
            <Check className="size-5 shrink-0 text-iris" aria-hidden />
            {p}
          </li>
        ))}
      </ul>
    </section>
  );
}
export function Certifications({ data }: { data: Content["certs"] }) {
  return (
    <section className="border-t py-16">
      <div className="container-x">
        <SectionHead {...data} />
        <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-line md:grid-cols-3 lg:grid-cols-6">
          {data.entries.map(([name, scope]) => (
            <li key={name} className="bg-white px-4 py-6 text-center">
              <Award className="mx-auto size-5 text-iris" aria-hidden />
              <h3 className="mt-3 text-sm font-medium">{name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{scope}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export function Comparison({ data }: { data: Content["comparison"] }) {
  const [head, ...rows] = data.rows;
  return (
    <section className="container-x py-20 lg:py-28">
      <SectionHead {...data} />
      <div
        className="mt-10 overflow-x-auto rounded-2xl border"
        tabIndex={0}
        role="region"
        aria-label={data.title}
      >
        <table className="w-full min-w-3xl table-fixed text-left text-sm [&_tr>:first-child]:sticky [&_tr>:first-child]:left-0 [&_tr>:first-child]:bg-white max-md:[&_tr>:first-child]:w-32 [&_tr>:nth-child(2)]:bg-iris-soft [&_tr>:nth-child(2)]:text-iris-deep">
          <thead>
            <tr>
              {head!.map((label) => (
                <th key={label} scope="col" className="p-5">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, ...cells]) => (
              <tr key={name} className="border-t">
                <th scope="row" className="p-5 font-medium">
                  {name}
                </th>
                {cells.map((v, i) => (
                  <td key={i} className="p-5">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
export function Reviews({ data }: { data: Content["reviews"] }) {
  return (
    <section className="container-x py-20 lg:py-28">
      <SectionHead {...data} />
      <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {data.scores.map(([platform, score]) => (
          <li key={platform} className="rounded-xl border px-4 py-5 text-center">
            <p className="heading">{score}</p>
            <p className="mt-2 text-sm text-muted-foreground">{platform}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {data.quotes.map((q) => (
          <figure key={q.name} className="rounded-2xl bg-mist p-8">
            <Stars />
            <blockquote className="mt-4 leading-relaxed">{q.quote}</blockquote>
            <figcaption className="mt-6 text-sm font-medium">
              {q.name} · {q.role}
            </figcaption>
          </figure>
        ))}
      </div>
      {data.logos.map((group) => (
        <div key={group.label} className="mt-12">
          <p className="eyebrow text-center">{group.label}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-4">
            {group.images.map((img) => (
              <li key={img.src}>
                <img
                  {...img}
                  width="128"
                  height="64"
                  loading="lazy"
                  className="h-16 w-32 object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
export function Questions({ data }: { data: Content["faq"] }) {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="container-x">
        <SectionHead {...data} />
        <div className="mx-auto mt-10 max-w-4xl">
          {data.answers.map(([q, a]) => (
            <details key={q} className="group border-b">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                {q}
                <Plus className="size-4 shrink-0 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pb-5 pr-10 leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Closing({ data, actions }: { data: Content["closing"]; actions: string[] }) {
  return (
    <section className="promo-card py-20 lg:py-28">
      <div className="container-x">
        <h2>{data.title}</h2>
        <p className="mt-4 max-w-xl text-lg">{data.text}</p>
        <Points items={data.points} />
        <Actions labels={actions} light />
      </div>
    </section>
  );
}
