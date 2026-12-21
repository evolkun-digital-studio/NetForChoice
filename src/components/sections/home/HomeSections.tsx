"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Headphones,
  MapPin,
  Smile,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/FadeUp";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { FaqList, SectionHead, Soft, Stars } from "../shared";
import { CUSTOMER_LOGOS, PARTNER_LOGOS, PLATFORM_RATINGS, type LogoEntry } from "./customer-proof";
import hero from "@/assets/hero-cloud-exterior.png?url";
import campus from "@/assets/colocation-campus.jpg?url";
import colocationHall from "@/assets/fiber-cables.jpg?url";
import corridor from "@/assets/network-corridor.jpg?url";
import noida from "@/assets/edge-noida.jpg?url";
import mumbai from "@/assets/edge-mumbai.jpg?url";
import bengaluru from "@/assets/edge-bengaluru.jpg?url";
import me from "@/assets/loc-middleeast.jpg?url";
import edgeCampus from "@/assets/edge-campus.jpg?url";

/* ---------------- Hero ---------------- */
export function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: { opacity: 1, y: 0 },
    animate: reduceMotion ? { opacity: 1, y: 0 } : { opacity: [0, 1], y: [12, 0] },
    transition: {
      duration: reduceMotion ? 0 : 0.7,
      delay: reduceMotion ? 0 : delay,
      ease: "easeOut" as const,
    },
  });

  return (
    <section id="top" aria-labelledby="hero-title" className="home-hero">
      <img
        src={hero}
        alt="Modern cloud data center exterior with visible server racks"
        width={1672}
        height={941}
        fetchPriority="high"
        className="home-hero__image"
      />
      <div className="home-hero__content">
        <motion.h1 id="hero-title" className="home-hero__title" {...reveal(0)}>
          India’s AI Data Center Infrastructure
          <br />
          Built to Power the Future of Businesses
        </motion.h1>
        <motion.p className="home-hero__description" {...reveal(0.1)}>
          Secure, scalable data center infrastructure designed to keep mission-critical workloads
        </motion.p>
        <motion.div className="home-hero__actions" {...reveal(0.2)}>
          <a href="#about" className="home-hero__cta">
            Explore solutions
          </a>
          <a href="/edge-datacenters" className="home-hero__tour">
            Book a site tour
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
export { About } from "./WhySection";

/* ---------------- Footprint ---------------- */
const REGIONS = {
  India: [
    { name: "Noida", meta: "Tier III · 18 MW", img: noida },
    { name: "Mumbai", meta: "Tier III · 24 MW", img: mumbai },
    { name: "Bengaluru", meta: "Tier III · 12 MW", img: bengaluru },
  ],
  "Middle East": [
    { name: "Dubai", meta: "Tier III · 6 MW", img: me },
    { name: "Abu Dhabi", meta: "Tier III · 4 MW", img: me },
    { name: "Muscat", meta: "Edge site · 2 MW", img: me },
  ],
  "United States": [
    { name: "Texas", meta: "Tier III · 10 MW", img: edgeCampus },
    { name: "Florida", meta: "Edge site · 3 MW", img: campus },
  ],
} as const;
type Region = keyof typeof REGIONS;

export function Footprint() {
  const [region, setRegion] = useState<Region>("India");
  return (
    <section id="footprint" className="bg-white py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead
            align="left"
            eyebrow="Global footprint"
            title={
              <>
                8 facilities, <Soft>3 regions</Soft>
              </>
            }
          />
          <div
            role="tablist"
            aria-label="Regions"
            className="inline-flex w-full overflow-x-auto rounded-full border border-line bg-white p-1 md:w-auto"
          >
            {(Object.keys(REGIONS) as Region[]).map((r) => (
              <button
                key={r}
                role="tab"
                aria-selected={region === r}
                onClick={() => setRegion(r)}
                className={cn(
                  "min-h-10 flex-1 shrink-0 whitespace-nowrap rounded-full px-4 text-sm transition-colors md:flex-none",
                  region === r ? "bg-ink text-white" : "text-ink/70 hover:text-ink",
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.ul
            key={region}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {REGIONS[region].map((l) => (
              <li
                key={l.name}
                className="group overflow-hidden rounded-2xl border border-line bg-white"
              >
                <div className="overflow-hidden">
                  <img
                    src={l.img}
                    alt={`${l.name} facility`}
                    width={768}
                    height={960}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-5">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg text-ink">
                      <MapPin className="h-4 w-4 text-iris" aria-hidden />
                      {l.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{l.meta}</p>
                  </div>
                  <a
                    href="/edge-datacenters"
                    aria-label={`View ${l.name}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------------- Support ---------------- */
const SUPPORT = [
  { icon: Clock, value: "45s", label: "Average first response" },
  { icon: Smile, value: "98%", label: "Customer satisfaction" },
  { icon: Headphones, value: "24×7", label: "Engineers across 3 time zones" },
];

export function Support() {
  return (
    <section
      id="support"
      className="bg-gradient-to-b from-[#F5F9FF] to-[#E6EFFF] py-[72px] font-normal lg:py-[120px]"
    >
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#044DE3]">
              Support
            </p>
            <h2 className="mt-3 max-w-[520px] text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[#0F172A] lg:text-[40px]">
              Somewhere in our network,{" "}
              <span className="whitespace-nowrap text-[#044DE3]">it's always 9 AM.</span>
            </h2>
            <p className="mt-5 max-w-[500px] text-[17px] font-normal leading-[1.65] text-[#475569]">
              Across India, the Gulf and the US, a {BRAND.name} engineer is always on shift, so your
              infrastructure is never waiting on a time zone.
            </p>
            <ul className="mt-10 grid sm:grid-cols-3">
              {SUPPORT.map((m, i) => (
                <li
                  key={m.label}
                  className={cn(
                    "py-5 first:pt-0 last:pb-0 sm:px-8 sm:py-0 sm:first:pl-0 sm:last:pr-0",
                    i > 0 && "border-t border-[#D6E2FA] sm:border-l sm:border-t-0",
                  )}
                >
                  <m.icon
                    className="h-[18px] w-[18px] text-[#044DE3]"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <p className="mt-3 text-[32px] font-normal leading-none tracking-[-0.02em] text-[#0F172A]">
                    {m.value}
                  </p>
                  <p className="mt-1 text-[14px] font-normal leading-[1.4] text-[#64748B]">
                    {m.label}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[12px] text-[#94A3B8]">
              *Sample metrics for presentation purposes.
            </p>
          </div>
          <FadeUp delay={0.1} className="relative">
            <div className="relative overflow-hidden rounded-[24px] shadow-[0_24px_48px_rgba(4,77,227,0.12)]">
              <img
                src={corridor}
                alt="Network corridor in a data center"
                width={1600}
                height={912}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,77,227,0)_50%,rgba(4,77,227,0.25)_100%)]"
              />
            </div>
            <div className="mt-4 max-w-[340px] rounded-[16px] bg-white p-5 shadow-[0_12px_32px_rgba(15,23,42,0.12)] lg:absolute lg:-bottom-8 lg:right-6 lg:mt-0 lg:w-[340px]">
              <p className="flex items-center gap-2 text-[12px] text-[#64748B]">
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" /> Ticket #48213 · resolved
              </p>
              <p className="mt-2 text-[15px] font-medium leading-[1.5] text-[#0F172A]">
                "Cross-connect provisioned in Mumbai, link is up."
              </p>
              <p className="mt-1 text-[13px] text-[#64748B]">Night shift, 02:14</p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Colocation ---------------- */
export function Colocation() {
  return (
    <section id="colocation" className="py-20 lg:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#044DE3]">
            Colocation
          </p>
          <h2 className="mt-3 text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[#0F172A] lg:text-[40px]">
            Enterprise colocation <span className="text-[#044DE3]">designed for growth</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-[17px] font-normal leading-[1.65] text-[#64748B]">
            Secure, scalable and ready for tomorrow. Run critical workloads with redundant power,
            cooling and connectivity.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-[1280px] gap-6">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)]">
            <FadeUp className="h-full">
              {/* Swap `colocationHall` for the generated data-hall image once it's added to src/assets. */}
              <article className="group relative isolate h-full min-h-[380px] overflow-hidden rounded-[24px] lg:min-h-[460px]">
                <img
                  src={colocationHall}
                  alt="Fibre optic cables plugged into a server patch panel"
                  width={1280}
                  height={768}
                  loading="lazy"
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,6,23,0.85)_0%,rgba(2,6,23,0.4)_55%,rgba(2,6,23,0)_100%)]"
                />
                <div className="flex h-full flex-col justify-end p-6 sm:p-10">
                  <div className="max-w-[460px]">
                    <h3 className="text-[24px] font-normal leading-[1.25] text-white sm:text-[28px]">
                      Hybrid cloud or AI expansion, run it on infrastructure that’s already
                      redundant.
                    </h3>
                    <p className="mt-3 text-[15px] font-normal leading-[1.6] text-white/75">
                      Flexible colocation lets you keep control of your hardware while we handle
                      power, cooling and security.
                    </p>
                  </div>
                </div>
              </article>
            </FadeUp>
            <FadeUp delay={0.08} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-[24px] border border-[#E3EAFB] bg-[#F5F8FF] p-6 sm:p-10">
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#044DE3]">
                    Readiness check
                  </p>
                  <h3 className="mt-3 text-[26px] font-normal leading-[1.25] text-[#0F172A]">
                    Is your infrastructure ready for AI-driven growth?
                  </h3>
                  <ul className="mt-6 grid gap-[14px]">
                    {[
                      "Power density above 20 kW per rack",
                      "Liquid-cooling ready halls",
                      "Direct links to major clouds",
                      "Room to scale in the same site",
                    ].map((x) => (
                      <li
                        key={x}
                        className="flex items-start gap-3 text-[15px] font-normal leading-[1.5] text-[#334155]"
                      >
                        <Check
                          className="mt-[3px] h-4 w-4 shrink-0 text-[#044DE3]"
                          strokeWidth={2}
                          aria-hidden
                        />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="/edge-datacenters"
                  className="group/cta mt-8 inline-flex h-11 items-center gap-2 self-start rounded-full bg-[#044DE3] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#033CB5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#044DE3]"
                >
                  Take the assessment
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-[3px]"
                    aria-hidden
                  />
                </a>
              </article>
            </FadeUp>
          </div>
          <FadeUp delay={0.12}>
            <article className="grid gap-6 rounded-3xl border border-line p-7 sm:p-9 md:grid-cols-[1fr_1.2fr] md:items-center">
              <img
                src={campus}
                alt="Data center building by the water"
                width={1280}
                height={768}
                loading="lazy"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
              <div>
                <h3 className="text-2xl font-light leading-snug text-ink">
                  More data, new threats, and AI next to everything else.
                </h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                  Many providers can offer space. Fewer can offer space that is future-ready.{" "}
                  {BRAND.name} halls are designed for high-density AI racks today and the cooling
                  upgrades of tomorrow, so you never move twice.
                </p>
              </div>
            </article>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Certifications ---------------- */
const CERTS = [
  { standard: "ISO/IEC 27001", scope: "Information security management" },
  { standard: "TIA-942-B Rated 3", scope: "Data center design and build" },
  { standard: "ISO/IEC 20000-1", scope: "IT service management" },
  { standard: "ISO/IEC 27017", scope: "Cloud security controls" },
  { standard: "ISO/IEC 27018", scope: "Cloud privacy protection" },
  { standard: "ISO 9001", scope: "Quality management" },
];

export function Certifications() {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <section id="certifications" className="border-t border-line py-20 lg:py-28">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <SectionHead
            align="left"
            eyebrow="Certified"
            title={
              <>
                Infrastructure you can <Soft>audit and trust</Soft>
              </>
            }
          />
          <div className="flex shrink-0 gap-2">
            {([-1, 1] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => scroll(d)}
                aria-label={d === -1 ? "Previous" : "Next"}
                className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-ink"
              >
                {d === -1 ? (
                  <ChevronLeft className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </button>
            ))}
          </div>
        </div>
        <ul
          ref={track}
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CERTS.map((c) => (
            <li
              key={c.standard}
              className="w-[78%] shrink-0 snap-start sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]"
            >
              <article className="flex h-full min-h-[220px] flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink">
                <Award className="h-6 w-6 text-iris" aria-hidden />
                <p className="mt-auto pt-10 text-xl font-light text-ink">{c.standard}</p>
                <p className="mt-1 text-sm text-muted-foreground">{c.scope}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
const QUOTES = [
  {
    quote:
      "We moved our accounting platform to NetForChoice and every branch now works on it at the same time with no lag. Our finance team is noticeably faster since the move.",
    name: "Aarav Menon",
    role: "Head of IT, Sample Retail Co.",
  },
  {
    quote:
      "We needed a storage partner for petabytes of media. Pricing was clear, support was proactive and performance has been steady for over a year.",
    name: "Priya Nair",
    role: "Data Platform Lead, Demo Media",
  },
  {
    quote:
      "Migration took one weekend. The engineers planned every step with us and we had zero downtime on the Monday.",
    name: "Kabir Shah",
    role: "CTO, Example Fintech",
  },
  {
    quote:
      "Their night shift fixed a carrier issue before our own monitoring flagged it. That is the kind of partner we wanted.",
    name: "Ishita Rao",
    role: "SRE Manager, Placeholder Labs",
  },
];

/** Gold review stars — platform scores read as ratings, not as brand accent. */
function RatingStars() {
  return (
    <span className="flex gap-0.5 text-[#F5A623]" aria-hidden>
      {Array.from({ length: 5 }, (_, n) => (
        <Star key={n} className="h-3 w-3 fill-current" />
      ))}
    </span>
  );
}

/** One tile in the "trusted by" / "technology partners" walls. */
function LogoTile({ entry }: { entry: LogoEntry }) {
  const Logo = entry.logo;
  return (
    <li className="flex min-h-[88px] items-center justify-center rounded-xl border border-line bg-white px-4 py-5 transition-colors hover:border-ink">
      <Logo />
    </li>
  );
}

function LogoWall({
  title,
  entries,
  columns,
}: {
  title: string;
  entries: readonly LogoEntry[];
  columns: string;
}) {
  return (
    <div>
      <p className="eyebrow text-center">{title}</p>
      <ul className={cn("mt-5 grid gap-4", columns)}>
        {entries.map((e) => (
          <LogoTile key={e.name} entry={e} />
        ))}
      </ul>
    </div>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % QUOTES.length), 7000);
    return () => clearInterval(t);
  }, [i]);
  const q = QUOTES[i]!;
  return (
    <section id="testimonials" className="bg-mist py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Customer reviews"
          title={
            <>
              What customers say about <Soft>{BRAND.name}</Soft>
            </>
          }
          text="Ratings from independent review platforms and words from the teams we host."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PLATFORM_RATINGS.map((r, idx) => {
            const Logo = r.logo;
            return (
              <FadeUp key={r.platform} delay={idx * 0.05}>
                <li className="h-full">
                  <a
                    href={r.href}
                    className="flex h-full flex-col items-center gap-3 rounded-2xl border border-line bg-white px-5 py-6 text-center transition-colors hover:border-ink"
                  >
                    <span className="flex h-9 items-center">
                      <Logo />
                    </span>
                    <span className="text-3xl font-light text-ink">{r.score}</span>
                    <RatingStars />
                    <span className="text-sm text-muted-foreground">{r.platform}</span>
                  </a>
                </li>
              </FadeUp>
            );
          })}
        </ul>

        <div
          className="mx-auto mt-12 max-w-4xl rounded-3xl border border-line bg-white p-8 sm:p-14"
          aria-live="polite"
        >
          <Stars className="justify-center" />
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="min-h-[220px] text-center"
            >
              <blockquote className="mt-6 text-xl font-light leading-relaxed text-ink sm:text-2xl">
                <span>“{q.quote}”</span>
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-3">
                <span
                  className="grid h-11 w-11 place-items-center rounded-full bg-ink text-sm text-white notranslate"
                  translate="no"
                >
                  <span>
                    {q.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </span>
                </span>
                <span className="text-left">
                  <span className="block text-sm text-ink">{q.name}</span>
                  <span className="block text-xs text-muted-foreground">{q.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="mt-6 flex justify-center gap-1" role="tablist" aria-label="Testimonials">
            {QUOTES.map((_, n) => (
              <button
                key={n}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-label={`Testimonial ${n + 1}`}
                onClick={() => setI(n)}
                className="grid h-10 w-7 place-items-center"
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    n === i ? "w-6 bg-ink" : "w-1.5 bg-ink/20",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- News ---------------- */
export { News } from "./NewsSection";

/* ---------------- FAQ ---------------- */
export const FAQS = [
  {
    q: "What is an AI data center?",
    a: "A facility designed for high-density compute such as GPU servers, with the power, cooling and networking needed to train and serve AI models reliably.",
  },
  {
    q: `How reliable is ${BRAND.name} on uptime and performance?`,
    a: "Every site is built to Tier III design with N+1 power and cooling, backed by a 99.99% uptime SLA with service credits. (Sample figures.)",
  },
  {
    q: "What does a data center actually do?",
    a: "It houses servers and network equipment in a secure, climate-controlled space with redundant power and connectivity, so your applications stay online.",
  },
  {
    q: "What are the main types of colocation?",
    a: "Retail colocation (single racks or cages), wholesale colocation (halls or suites) and build-to-suit facilities designed for one customer.",
  },
  {
    q: "What support do you offer?",
    a: "24×7 remote hands, managed monitoring and patching, migration planning and a named account engineer on enterprise plans.",
  },
  {
    q: "How do I choose a data center provider?",
    a: "Compare tier rating, certifications, power density, carrier choice, location and written SLAs. Our buyer checklist covers each one.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-line py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHead
          align="left"
          eyebrow="FAQ"
          title={
            <>
              Questions, <Soft>answered</Soft>
            </>
          }
          text="Can't find what you need? Ask our assistant at the bottom of the page."
        />
        <FaqList items={FAQS} />
      </div>
    </section>
  );
}
