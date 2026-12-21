"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CalendarDays,
  Check,
  ChevronRight,
  Cloud,
  DollarSign,
  Headphones,
  MapPin,
  MessageCircle,
  Rocket,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/FadeUp";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import {
  CompareTable,
  FaqList,
  IconTile,
  SectionHead,
  Soft,
  Stars,
  type CompareGroup,
} from "../shared";
import {
  CERTIFICATIONS,
  CHECKLIST,
  CLIENT_LOGOS,
  COLOCATION,
  CUSTOMER_REVIEWS,
  EVENTS,
  FAQS,
  GUIDES,
  INDUSTRIES,
  INFRASTRUCTURE,
  LOCATIONS,
  PARTNER_LOGOS,
  RATINGS,
  SERVICES,
} from "./edge-content";
import campus from "@/assets/edge-campus.jpg?url";

export function EdgeHero() {
  return (
    <section className="relative overflow-hidden pt-16">
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative pt-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-ink">
              Data centers
            </li>
          </ol>
        </nav>
        <div className="grid gap-12 py-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-16">
          <FadeUp>
            <p className="eyebrow">Tier III · India</p>
            <h1 className="mt-4 text-[clamp(2.25rem,4.6vw,4.25rem)] font-light leading-[1.04] tracking-[-0.04em] text-ink">
              Tier III data centers <Soft>for colocation and managed services</Soft>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Host your servers with a 99.99% uptime SLA. {BRAND.name} runs Rated-3 facilities in
              Noida, Mumbai and Bengaluru with redundant power, secure access and engineers on duty
              24×7. Start with one rack and grow.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="ink" size="xl">
                <a href="#colocation-options">
                  Get a colocation quote <ArrowRight />
                </a>
              </Button>
              <Button asChild variant="line" size="xl">
                <a href="#footer">Book a site tour</a>
              </Button>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {["TIA-942-B Rated-3", "ISO/IEC 27001", "24×7 monitoring"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-mint" />
                  {t}
                </li>
              ))}
            </ul>
          </FadeUp>
          <FadeUp delay={0.1} className="relative">
            <img
              src={campus}
              alt="Data center campus entrance"
              width={1600}
              height={1024}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift"
            />
            <div className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl border border-line bg-white p-4 shadow-soft sm:left-8 sm:right-auto sm:w-80">
              <div>
                <p className="text-xs text-muted-foreground">Average rating</p>
                <p className="text-2xl font-light text-ink">4.9 / 5</p>
              </div>
              <Stars />
            </div>
          </FadeUp>
        </div>
      </div>
      <div className="border-y border-line bg-white">
        <ul className="container-x grid grid-cols-2 lg:grid-cols-4">
          {[
            [ShieldCheck, "99.99%", "Uptime SLA"],
            [Building2, "Tier III", "Redundant power and cooling"],
            [MapPin, "3 metros", "Plus Gulf and US sites"],
            [Headphones, "24×7", "Monitoring and support"],
          ].map(([Icon, v, t], i) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <li
                key={String(v)}
                className={cn(
                  "flex items-center gap-4 py-7",
                  i % 2 === 1 && "border-l border-line pl-4",
                  i > 0 && "lg:border-l lg:pl-8",
                )}
              >
                <IconTile icon={I} />
                <div>
                  <p className="text-2xl font-light text-ink">{String(v)}</p>
                  <p className="text-xs text-muted-foreground">{String(t)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function EdgeLocations() {
  return (
    <section id="locations" className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Footprint"
          title={
            <>
              Locations in India <Soft>and worldwide</Soft>
            </>
          }
          text="Place infrastructure close to your users. Every India site offers colocation, dedicated servers and managed services."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {LOCATIONS.map((l, i) => (
            <FadeUp key={l.title} delay={i * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-colors hover:border-ink">
                <img
                  src={l.image}
                  alt={`${l.title} skyline`}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-light text-ink">{l.title}</h3>
                    <ArrowUpRight className="h-5 w-5 text-ink/40 transition-colors group-hover:text-ink" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{l.text}</p>
                  <div className="mt-5 flex gap-2">
                    {l.stats.map((s) => (
                      <span key={s} className="rounded-md bg-mist px-2.5 py-1 text-xs text-ink">
                        {s}
                      </span>
                    ))}
                  </div>
                  <p className="mt-auto pt-5 text-xs text-muted-foreground">{l.detail}</p>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-4">
          <p className="eyebrow">Also available outside India</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {["Dubai", "Abu Dhabi", "Muscat", "Texas", "Florida"].map((l) => (
              <li
                key={l}
                className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-ink"
              >
                <MapPin className="h-3.5 w-3.5 text-iris" />
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function EdgeServices() {
  return (
    <section className="bg-mist pb-[120px] pt-20 lg:pt-28">
      <div className="container-x">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#044DE3]">
            Services
          </p>
          <h2 className="mt-3 text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[#0F172A] lg:text-[40px]">
            Services that cover <span className="text-[#044DE3]">your entire stack</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[17px] font-normal leading-[1.65] text-[#64748B]">
            Bring your own hardware, rent ours or let our engineers run everything — all in the same
            certified facilities.
          </p>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const linkClass =
              "group/link mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-medium text-[#044DE3]";
            const linkBody = (
              <>
                <span>{s.link}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-[3px]"
                  aria-hidden
                />
              </>
            );
            return (
              <FadeUp key={s.title} delay={(i % 3) * 0.05} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E8ECF2] bg-white transition-[transform,box-shadow] duration-[250ms] ease-[ease] hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(15,23,42,0.08)]">
                  {s.image ? (
                    <img
                      src={s.image}
                      alt=""
                      loading="lazy"
                      width={1024}
                      height={768}
                      className="h-[220px] w-full rounded-t-[20px] object-cover"
                    />
                  ) : (
                    <div className="promo-card grid h-[220px] place-items-center rounded-t-[20px]">
                      <s.icon className="h-10 w-10 text-white/90" aria-hidden />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-[22px] font-medium leading-[1.3] tracking-[-0.01em] text-[#0F172A]">
                      {s.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-[15px] font-normal leading-[1.6] text-[#64748B]">
                      {s.text}
                    </p>
                    {s.href === "/ai-gpu-server" ? (
                      <Link href="/ai-gpu-server" className={linkClass}>
                        {linkBody}
                      </Link>
                    ) : (
                      <a href={s.href} className={linkClass}>
                        {linkBody}
                      </a>
                    )}
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function EdgeColocation() {
  return (
    <section id="colocation-options" className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Colocation"
          title={
            <>
              Start with one rack, <Soft>grow to a building</Soft>
            </>
          }
          text="Pay for the space and power you need today. Expand in the same facility with no migration and no downtime."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COLOCATION.map((c, i) => (
            <FadeUp key={c.title} delay={i * 0.05}>
              <li
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border bg-white p-6",
                  c.popular ? "border-iris shadow-lift" : "border-line",
                )}
              >
                {c.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-iris px-3 py-1 text-xs text-white">
                    Most popular
                  </span>
                )}
                <IconTile icon={c.icon} />
                <h3 className="mt-5 text-lg text-ink">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
                <p className="mt-5 text-3xl font-light tracking-tight text-ink">
                  {c.price}
                  <span className="text-sm text-muted-foreground">{c.unit}</span>
                </p>
                <a
                  href="#footer"
                  className={cn(
                    "mt-5 flex min-h-11 items-center justify-center rounded-lg text-sm font-medium transition-colors",
                    c.popular
                      ? "bg-iris text-white hover:bg-ink"
                      : "bg-ink text-white hover:bg-iris",
                  )}
                >
                  {c.price === "Custom" ? "Talk to sales" : "Get started"}
                </a>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm text-ink/85">
                  {c.feats.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-5 text-xs text-muted-foreground">Best for: {c.best}</p>
              </li>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function EdgeInfrastructure() {
  return (
    <section className="bg-ink py-20 text-white lg:py-28">
      <div className="container-x">
        <SectionHead
          light
          eyebrow="Infrastructure"
          title={
            <>
              Designed so you <span className="text-white/45">never go offline</span>
            </>
          }
          text="Every critical layer has a backup, so one failure never reaches your applications."
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {INFRASTRUCTURE.map((c) => (
            <li key={c.title} className="bg-ink p-7">
              <c.icon className="h-5 w-5 text-[#B7AEFF]" aria-hidden />
              <h3 className="mt-5 text-lg">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function EdgeWhyChoose() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <FadeUp>
          <p className="eyebrow">Why {BRAND.name}</p>
          <h2 className="display mt-3 text-ink">
            Why growing businesses <Soft>choose us</Soft>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Building your own server room means buying UPS, cooling, generators and security, then
            hiring people to run them. {BRAND.name} gives you all of it as a service: you pay for
            space and power, we keep the facility online.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Big campuses are built for hyperscalers. We're built for growing teams: transparent
            pricing, a written SLA, engineers who answer fast and the freedom to start small.
          </p>
          <Button asChild variant="ink" size="xl" className="mt-8">
            <a href="#footer">
              Talk to an expert <ArrowRight />
            </a>
          </Button>
        </FadeUp>
        <FadeUp delay={0.1}>
          <ul className="rounded-2xl border border-line bg-mist p-6 sm:p-8">
            {[
              "Redundant power, cooling and network paths",
              "Physical security from gate to rack",
              "24×7 monitoring and engineer support",
              "Data stays in-country for compliance",
              "Pay for space and power, not a building",
            ].map((x) => (
              <li
                key={x}
                className="flex gap-3 border-b border-line py-4 text-sm text-ink first:pt-0 last:border-0 last:pb-0"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                {x}
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}

export function EdgeCertifications() {
  return (
    <section className="border-y border-line py-16">
      <div className="container-x">
        <p className="eyebrow text-center">Certified infrastructure you can audit</p>
        <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
          {CERTIFICATIONS.map((c) => (
            <li key={c.title} className="bg-white px-4 py-6 text-center">
              <c.icon className="mx-auto h-5 w-5 text-iris" aria-hidden />
              <h3 className="mt-3 text-sm text-ink">{c.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function EdgeChecklist() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Buyer checklist"
          title={
            <>
              Eight checks for <Soft>any data center</Soft>
            </>
          }
          text={`Use these to compare providers. This is how ${BRAND.name} measures up.`}
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CHECKLIST.map((c, i) => (
            <FadeUp key={c.title} delay={(i % 4) * 0.04}>
              <li className="h-full rounded-2xl border border-line p-6">
                <IconTile icon={c.icon} />
                <h3 className="mt-5 text-sub text-ink">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </li>
            </FadeUp>
          ))}
        </ul>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="ink" size="xl">
            <a href="#footer">
              Book a site tour <ArrowRight />
            </a>
          </Button>
          <Button asChild variant="line" size="xl">
            <a href="#colocation-options">Get a colocation quote</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

const COMPARE: CompareGroup[] = [
  {
    label: "Cost",
    icon: DollarSign,
    rows: [
      { label: "Upfront capital", values: ["None", "High", "None"] },
      { label: "Monthly cost predictability", values: [true, true, false] },
      { label: "Egress fees", values: [false, false, true] },
    ],
  },
  {
    label: "Reliability",
    icon: ShieldCheck,
    rows: [
      { label: "Tier III design", values: [true, false, true] },
      { label: "Written uptime SLA", values: ["99.99%", "—", "Varies"] },
      { label: "Redundant power and cooling", values: [true, false, true] },
    ],
  },
  {
    label: "Control",
    icon: Wrench,
    rows: [
      { label: "Own your hardware", values: [true, true, false] },
      { label: "Custom network design", values: [true, true, false] },
      { label: "Data stays in-country", values: [true, true, "Depends"] },
    ],
  },
  {
    label: "Operations",
    icon: Headphones,
    rows: [
      { label: "24×7 engineers on site", values: [true, false, false] },
      { label: "Scale without moving", values: [true, false, true] },
      { label: "Direct cloud links", values: [true, false, true] },
    ],
  },
];

export function EdgeCompare() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="container-x max-w-5xl">
        <SectionHead
          title="Compare your options"
          text="Colocation vs. an in-house server room vs. public cloud — at a glance."
        />
        <div className="mt-12 min-w-0 rounded-2xl bg-white p-4 md:px-6 md:py-0">
          <CompareTable
            plans={[
              { name: `${BRAND.name} colocation`, price: "From ₹18,000/mo", cta: "Get a quote" },
              { name: "In-house room", price: "₹40L+ upfront", cta: "Compare costs" },
              { name: "Public cloud", price: "Usage based", cta: "Plan hybrid" },
            ]}
            groups={COMPARE}
            mobileTabs={[
              { label: "Colocation", icon: Server },
              { label: "In-house", icon: Building2 },
              { label: "Public cloud", icon: Cloud },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

export function EdgeIndustries() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Industries"
          title={
            <>
              Built for every <Soft>industry</Soft>
            </>
          }
          text="From banks to game studios, we host systems that can't afford downtime."
        />
        <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((it) => (
            <li key={it.title} className="flex gap-4 bg-white p-5 transition-colors hover:bg-mist">
              <it.icon className="mt-0.5 h-5 w-5 shrink-0 text-iris" aria-hidden />
              <div>
                <h3 className="text-sub text-ink">{it.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function EdgeCustomerReviews() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Customer reviews"
          title={
            <>
              What customers <Soft>say</Soft>
            </>
          }
          text="Sample ratings and quotes for the pitch."
        />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {RATINGS.map(([name, score]) => (
            <li
              key={name}
              className="flex flex-col items-center rounded-xl border border-line bg-white px-4 py-5 text-center"
            >
              <p className="text-3xl font-light text-ink">{score}</p>
              <Stars className="mt-2" />
              <p className="mt-2 text-xs text-muted-foreground">{name}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOMER_REVIEWS.map((r) => (
            <li key={r.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-6">
                <Stars />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-xs text-white">
                    {r.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-sm text-ink">{r.name}</span>
                    <span className="block text-xs text-muted-foreground">{r.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-14">
          <p className="eyebrow text-center">Trusted by teams at</p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CLIENT_LOGOS.map((l) => (
              <li
                key={l}
                className="grid h-16 place-items-center rounded-xl border border-line bg-white text-sm uppercase tracking-[0.18em] text-ink/55"
              >
                {l}
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-10 text-center">Technology partners</p>
          <ul className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
            {PARTNER_LOGOS.map((l) => (
              <li
                key={l}
                className="grid h-16 place-items-center rounded-xl border border-dashed border-ink/15 text-sm text-ink/55"
              >
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function EdgeEvents() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Events"
          title={
            <>
              {BRAND.name} <Soft>in the news</Soft>
            </>
          }
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {EVENTS.map((e) => (
            <li
              key={e.title}
              className="rounded-2xl border border-line p-6 transition-colors hover:border-ink"
            >
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <CalendarDays className="h-4 w-4 text-iris" />
                {e.date}
              </p>
              <h3 className="mt-5 text-lg leading-snug text-ink">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function EdgeFaqs() {
  return (
    <section className="border-t border-line py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="FAQ"
          title="Data center FAQs"
          text="Quick answers on locations, tiers, pricing and getting started."
        />
        <div className="mt-10">
          <FaqList items={FAQS} columns={2} />
        </div>
      </div>
    </section>
  );
}

export function EdgeConsultation() {
  return (
    <section className="pb-20 lg:pb-28">
      <div className="container-x">
        <div className="promo-card grid gap-8 overflow-hidden rounded-3xl p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs">
              <MessageCircle className="h-3.5 w-3.5" /> Free consultation
            </span>
            <h2 className="display mt-5">
              Plan your colocation move <span className="text-white/55">with our engineers</span>
            </h2>
            <p className="mt-4 max-w-xl text-white/70">
              Share your rack count, power needs and preferred city. We'll suggest the right site
              and setup.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {["No obligation", "Clear written quote", "Reply within a day"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="rounded-2xl bg-white p-5 text-ink">
            {[
              ["Work email", "you@company.com"],
              ["Racks needed", "e.g. 4"],
            ].map(([l, p]) => (
              <label key={l} className="mb-3 block text-sm">
                {l}
                <input
                  placeholder={p}
                  className="mt-1.5 h-11 w-full rounded-lg border border-line px-3 text-sm outline-none focus:border-ink"
                />
              </label>
            ))}
            <Button type="submit" variant="ink" size="xl" className="mt-2 w-full">
              Talk to an expert <ArrowRight />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

function GuideIcon({ i }: { i: number }) {
  const I = [Award, Cloud, Rocket][i] ?? Award;
  return <I className="h-5 w-5 text-ink/30" aria-hidden />;
}

export function EdgeGuides() {
  return (
    <section id="guides" className="bg-mist py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHead
            align="left"
            eyebrow="Learning hub"
            title={
              <>
                Data center <Soft>guides</Soft>
              </>
            }
            text="Read these before you shortlist a provider."
          />
          <Button asChild variant="line" size="md">
            <a href="#guides">
              All guides <ArrowRight />
            </a>
          </Button>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {GUIDES.map((g, i) => (
            <li key={g.title}>
              <a
                href="#guides"
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-iris-soft px-2.5 py-1 text-xs text-iris">
                    {g.tag}
                  </span>
                  <GuideIcon i={i} />
                </div>
                <h3 className="mt-8 text-xl font-light leading-snug text-ink">{g.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{g.text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-ink group-hover:text-iris">
                  Read guide <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
