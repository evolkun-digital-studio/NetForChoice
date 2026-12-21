"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Box,
  Check,
  ChevronRight,
  Cpu,
  Database,
  Globe,
  HardDrive,
  Headphones,
  Lock,
  Network,
  Quote,
  Rocket,
  Scan,
  Server,
  Shield,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/FadeUp";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { CompareTable, IconTile, SectionHead, Soft, Stars, type CompareGroup } from "../shared";
import { ServerOptions, Step } from "./ServerOptions";
import heroImg from "@/assets/gpu-hero.jpg?url";
import innovationImg from "@/assets/gpu-innovation.jpg?url";

export function GpuHero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink pt-16 text-white">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-iris/35 blur-[120px]"
        aria-hidden
      />
      <div className="container-x relative pb-16 pt-10 sm:pt-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/55">
            <li>
              <a href="/" className="hover:text-white">
                Home
              </a>
            </li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <li>Products</li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <li aria-current="page" className="text-white">
              Cloud GPU
            </li>
          </ol>
        </nav>
        <div className="mx-auto mt-12 max-w-4xl text-center">
          <FadeUp>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/80">
              Introducing {BRAND.cloud}
            </span>
            <h1 className="display-xl mt-7">
              Cloud GPU servers <span className="text-white/45">for AI that ships</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
              Fast, secure and scalable infrastructure for training, inference, SaaS and
              high-performance computing.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild variant="white" size="xl">
                <a href="#plans">
                  See GPU plans <ArrowRight />
                </a>
              </Button>
              <Button asChild variant="lineLight" size="xl">
                <a href="#deploy">Configure a server</a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-white/50">From ₹640/mo · hourly billing · no lock-in</p>
          </FadeUp>
        </div>
        <FadeUp delay={0.15} className="relative mx-auto mt-14 max-w-5xl">
          <img
            src={heroImg}
            alt="GPU servers in a rack"
            width={1280}
            height={1024}
            fetchPriority="high"
            className="aspect-[16/9] w-full rounded-3xl border border-white/10 object-cover sm:aspect-[16/7]"
          />
          <div className="absolute inset-x-3 bottom-3 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
            {[
              ["30s", "to first boot"],
              ["8×", "GPUs per node"],
              ["200 GbE", "cluster fabric"],
            ].map(([v, l]) => (
              <div key={l} className="bg-ink/70 px-3 py-3 sm:px-5 sm:py-4">
                <p className="text-lg font-light sm:text-2xl">{v}</p>
                <p className="text-[0.7rem] text-white/55 sm:text-xs">{l}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

export const FEATURES = [
  {
    icon: Cpu,
    title: "GPU cloud",
    text: "NVIDIA GPUs for inference, training and high-performance workloads.",
  },
  {
    icon: Database,
    title: "Object storage",
    text: "S3-compatible storage for datasets, models and backups.",
  },
  {
    icon: Network,
    title: "Load balancers",
    text: "Health checks and failover across your instances.",
  },
  {
    icon: Shield,
    title: "Cloud firewall",
    text: "Block unwanted traffic before it reaches workloads.",
  },
  { icon: Lock, title: "REST API", text: "Automate provisioning from your own tools." },
  { icon: Globe, title: "Virtual router", text: "Private networking for multi-node deployments." },
  { icon: Box, title: "Snapshots and backup", text: "Instant snapshots to protect your data." },
  { icon: ShieldCheck, title: "DDoS protection", text: "Real-time detection and mitigation." },
];

export function WhyChoose() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Platform"
          title={
            <>
              Everything around the GPU, <Soft>included</Soft>
            </>
          }
          text="Powerful, scalable hosting for AI workloads, cloud computing and GPU servers."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <li key={f.title} className="bg-white p-6 transition-colors hover:bg-mist">
              <IconTile icon={f.icon} />
              <h3 className="mt-5 text-xl! leading-snug! font-normal! tracking-tight! text-ink">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Hostinger-style plan cards ---------- */
const PLANS = [
  {
    name: "Starter",
    gpu: "1× RTX 4000-class",
    price: "₹640",
    old: "₹890",
    save: "Save 28%",
    feats: ["24 GB VRAM", "8 vCPU · 32 GB RAM", "1 TB NVMe", "Hourly billing"],
  },
  {
    name: "Pro",
    gpu: "1× L40S-class",
    price: "₹4,160",
    old: "₹5,600",
    save: "Save 26%",
    popular: true,
    feats: [
      "48 GB VRAM",
      "16 vCPU · 128 GB RAM",
      "2 TB NVMe",
      "Priority support",
      "Private networking",
    ],
  },
  {
    name: "Scale",
    gpu: "4× A100-class",
    price: "₹20,480",
    old: "₹26,900",
    save: "Save 24%",
    feats: [
      "320 GB VRAM total",
      "64 vCPU · 512 GB RAM",
      "4 TB NVMe",
      "100 GbE fabric",
      "Named engineer",
    ],
  },
];

export function GpuPlans() {
  const [yearly, setYearly] = useState(true);
  return (
    <section id="plans" className="bg-mist py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Pricing"
          title={<>Pick your GPU plan</>}
          text="Sample prices for the pitch. Every plan includes DDoS protection and free migration."
        />
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Billing period"
            className="inline-flex rounded-full border border-line bg-white p-1"
          >
            {[
              ["Monthly", false],
              ["12 months", true],
            ].map(([l, v]) => (
              <button
                key={String(l)}
                role="tab"
                aria-selected={yearly === v}
                onClick={() => setYearly(v as boolean)}
                className={cn(
                  "min-h-10 rounded-full px-5 text-sm",
                  yearly === v ? "bg-ink text-white" : "text-ink/70",
                )}
              >
                {l as string}
              </button>
            ))}
          </div>
        </div>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.06}>
              <li
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border bg-white p-7",
                  p.popular ? "border-iris shadow-lift" : "border-line",
                )}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-7 rounded-full bg-iris px-3 py-1 text-xs text-white">
                    Most popular
                  </span>
                )}
                <div className="flex items-center justify-between">
                  <h3 className="text-xl text-ink">{p.name}</h3>
                  {yearly && (
                    <span className="rounded-full bg-iris-soft px-2.5 py-1 text-xs text-iris">
                      {p.save}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{p.gpu}</p>
                <div className="mt-6">
                  {yearly && <p className="text-sm text-muted-foreground line-through">{p.old}</p>}
                  <p className="text-4xl font-light tracking-tight text-ink">
                    {yearly ? p.price : p.old}
                    <span className="text-base text-muted-foreground">/mo</span>
                  </p>
                </div>
                <a
                  href="#deploy"
                  className={cn(
                    "mt-6 flex min-h-11 items-center justify-center rounded-lg text-sm font-medium transition-colors",
                    p.popular
                      ? "bg-iris text-white hover:bg-ink"
                      : "bg-ink text-white hover:bg-iris",
                  )}
                >
                  Choose plan
                </a>
                <ul className="mt-7 space-y-3 border-t border-line pt-6 text-sm text-ink/85">
                  {p.feats.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                      {f}
                    </li>
                  ))}
                </ul>
              </li>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}

const COMPARE: CompareGroup[] = [
  {
    label: "Top features",
    icon: Rocket,
    rows: [
      { label: "GPU", values: ["1× RTX 4000-class", "1× L40S-class", "4× A100-class"] },
      { label: "VRAM", values: ["24 GB", "48 GB", "320 GB"] },
      { label: "NVMe storage", values: ["1 TB", "2 TB", "4 TB"] },
      { label: "Hourly billing", values: [true, true, true] },
    ],
  },
  {
    label: "Network",
    icon: Network,
    rows: [
      { label: "Public bandwidth", values: ["1 Gbps", "10 Gbps", "25 Gbps"] },
      { label: "Private networking", values: [false, true, true] },
      { label: "Cluster fabric", values: [false, false, "100 GbE"] },
    ],
  },
  {
    label: "Security",
    icon: ShieldCheck,
    rows: [
      { label: "DDoS protection", values: [true, true, true] },
      { label: "Cloud firewall", values: [true, true, true] },
      { label: "Dedicated tenancy", values: [false, false, true] },
    ],
  },
  {
    label: "Service and support",
    icon: Headphones,
    rows: [
      { label: "24×7 support", values: [true, true, true] },
      { label: "Priority queue", values: [false, true, true] },
      { label: "Named engineer", values: [false, false, true] },
    ],
  },
  {
    label: "Technical details",
    icon: HardDrive,
    rows: [
      { label: "Snapshots", values: ["2", "10", "Unlimited"] },
      { label: "API access", values: [true, true, true] },
      { label: "Kubernetes ready", values: [false, true, true] },
    ],
  },
];

export function GpuCompare() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x max-w-5xl">
        <SectionHead
          title="Compare our plans"
          text="See at a glance what each plan costs and what you get for your money."
        />
        <div className="mt-12">
          <CompareTable
            plans={PLANS.map((p) => ({ name: p.name, price: `${p.price}/mo` }))}
            groups={COMPARE}
            ctaHref="#deploy"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Spec catalog ---------- */
type Table = { tab: string; head: string[]; rows: string[][] };
const ASK = "Contact sales";
const TABLES: Table[] = [
  {
    tab: "Single GPU",
    head: ["GPU", "VRAM", "CPU", "RAM", "NVMe", "Monthly"],
    rows: [
      ["RTX 3000-class", "12 GB", "8 core", "32 GB", "1 TB", ASK],
      ["RTX 4000-class", "24 GB", "12 core", "64 GB", "1 TB", ASK],
      ["RTX 5000-class", "48 GB", "16 core", "128 GB", "2 TB", ASK],
      ["RTX 6000-class", "96 GB", "24 core", "256 GB", "2 TB", ASK],
    ],
  },
  {
    tab: "Multi-GPU",
    head: ["Configuration", "Total VRAM", "System RAM", "NVMe", "Monthly"],
    rows: [
      ["2× RTX 4000-class", "48 GB", "256 GB", "2 TB", ASK],
      ["4× RTX 4000-class", "96 GB", "512 GB", "4 TB", ASK],
      ["2× RTX 6000-class", "192 GB", "512 GB+", "4 TB", ASK],
      ["4× RTX 6000-class", "384 GB", "1 TB+", "8 TB", ASK],
    ],
  },
  {
    tab: "Enterprise AI",
    head: ["GPU", "VRAM", "Base server", "Monthly"],
    rows: [
      ["L4-class", "24 GB", "16 core / 128 GB / 1 TB", ASK],
      ["L40S-class", "48 GB", "16 core / 128 GB / 1 TB", ASK],
      ["A100-class", "80 GB", "32 core / 256 GB / 2 TB", ASK],
      ["H100-class", "80 GB", "32+ core / 256 GB+ / 2 TB", ASK],
      ["H200-class", "141 GB", "48+ core / 512 GB / 4 TB", ASK],
    ],
  },
  {
    tab: "Clusters",
    head: ["Platform", "GPUs", "Typical system", "Model"],
    rows: [
      ["A100-class", "4 / 8", "512 GB–1 TB / 40–100 GbE", "Custom quote"],
      ["L40S-class", "4 / 8", "512 GB–1 TB / 40–100 GbE", "Custom quote"],
      ["H100 / H200-class", "4 / 8", "1–2 TB / 100–200 GbE", ASK],
    ],
  },
];

export function GpuCompute() {
  const [active, setActive] = useState(0);
  const t = TABLES[active]!;
  return (
    <section id="compute" className="border-t border-line bg-mist py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Catalog"
          title={
            <>
              {BRAND.cloud} <Soft>GPU compute</Soft>
            </>
          }
          text="Workstation-class GPUs for price-performance, enterprise GPUs for scale."
        />
        <div
          role="tablist"
          aria-label="GPU catalog"
          className="mx-auto mt-10 flex max-w-full overflow-x-auto rounded-full border border-line bg-white p-1 sm:w-fit"
        >
          {TABLES.map((x, i) => (
            <button
              key={x.tab}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "min-h-10 shrink-0 rounded-full px-5 text-sm",
                i === active ? "bg-ink text-white" : "text-ink/70 hover:text-ink",
              )}
            >
              {x.tab}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-8 max-w-5xl overflow-x-auto rounded-2xl border border-line bg-white"
          >
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead>
                <tr className="border-b border-line">
                  {t.head.map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="px-5 py-4 text-xs font-normal text-muted-foreground"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((r, ri) => (
                  <tr key={ri} className="border-b border-line last:border-0 hover:bg-mist">
                    {r.map((c, ci) => (
                      <td key={ci} className={cn("px-5 py-4 text-ink/80", ci === 0 && "text-ink")}>
                        {c === ASK ? (
                          <a href="#footer" className="text-iris hover:underline">
                            {c}
                          </a>
                        ) : (
                          c
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export function Innovation() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-ink">
          <img
            src={innovationImg}
            alt=""
            width={1600}
            height={912}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
          <div className="relative max-w-2xl p-8 text-white sm:p-14">
            <p className="eyebrow text-white/50">Built for AI innovation</p>
            <h2 className="display mt-3">
              Why wait <span className="text-white/45">for capacity?</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/65">
              {BRAND.cloud} lets AI teams train models, test deep-learning ideas and run production
              inference on the same platform, with performance you can plan around.
            </p>
            <Button asChild variant="white" size="xl" className="mt-8">
              <a href="#deploy">
                Start building <ArrowRight />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const LOCATIONS = [
  { id: "Noida · Zone 1", region: "North India" },
  { id: "Mumbai · Zone 1", region: "West India" },
  { id: "Bengaluru · Zone 1", region: "South India" },
];

export function Deploy() {
  const [loc, setLoc] = useState(2);
  const [qty, setQty] = useState(2);
  return (
    <section id="deploy" className="border-t border-line bg-mist py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Configurator"
          title={
            <>
              Spin up a server <Soft>in under 30 seconds</Soft>
            </>
          }
          text="NVMe storage, hourly billing, no lock-in. Scale from one box to a fleet."
        />
        <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-line px-5 py-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
              </span>
              <span className="ml-2 font-mono text-xs">console.netforchoice.example</span>
            </span>
            <span className="flex items-center gap-2 text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Ready
            </span>
          </div>
          <div className="border-b border-line p-5 sm:p-8">
            <Step
              n={1}
              title="Choose location"
              text="Pick the site closest to your users for the lowest latency."
            />
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {LOCATIONS.map((l, i) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => setLoc(i)}
                    aria-pressed={loc === i}
                    className={cn(
                      "relative w-full rounded-xl border p-4 text-left transition-colors",
                      loc === i ? "border-ink bg-white" : "border-line hover:border-ink/40",
                    )}
                  >
                    {loc === i && (
                      <Check className="absolute right-3 top-3 h-4 w-4 text-iris" aria-hidden />
                    )}
                    <span className="block text-sm text-ink">{l.id}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{l.region}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <ServerOptions location={LOCATIONS[loc]!.id} quantity={qty} setQuantity={setQty} />
        </div>
      </div>
    </section>
  );
}

export const BENEFITS = [
  {
    icon: Scan,
    title: "AI and HPC optimised",
    text: "Tuned for training, inference and other demanding deep-learning workloads.",
  },
  {
    icon: Server,
    title: "Dedicated GPU servers",
    text: "Exclusive VRAM and compute with no noisy neighbours.",
  },
  {
    icon: Cpu,
    title: "Advanced virtualisation",
    text: "Server-level isolation, live migration and fine control.",
  },
  {
    icon: Globe,
    title: "Local data residency",
    text: "Keep sensitive data inside the region with optimised egress.",
  },
  {
    icon: Box,
    title: "Global workloads",
    text: "Run inference and distributed training across regions.",
  },
];

export function GpuBenefits() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHead
          align="left"
          eyebrow="Benefits"
          title={
            <>
              Cloud servers built for <Soft>AI and enterprise</Soft>
            </>
          }
          text="High-performance infrastructure for AI, HPC and global workloads."
        />
        <ul className="divide-y divide-line border-y border-line">
          {BENEFITS.map((b) => (
            <li key={b.title} className="flex gap-5 py-6">
              <IconTile icon={b.icon} />
              <div>
                <h3 className="text-lg text-ink">{b.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    name: "Rohan Iyer",
    role: "ML Research Lead",
    text: "Our training pipelines run about three times faster than on our previous provider, and GPU availability has been consistent.",
  },
  {
    name: "Meera Das",
    role: "Startup Founder",
    text: "Renting a cluster took minutes. When we needed to scale, support replied straight away.",
  },
  {
    name: "Daniel Brooks",
    role: "Cloud Engineer",
    text: "We serve large inference models every day. Latency is stable and the pricing was the best we found.",
  },
  {
    name: "Arjun Kapoor",
    role: "Software Developer",
    text: "The console is simple. Creating and managing GPU servers feels effortless for beginners and experts.",
  },
];

export function GpuReviews() {
  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="container-x">
        <SectionHead
          eyebrow="Reviews"
          title={
            <>
              What our users <Soft>say</Soft>
            </>
          }
          text="Sample reviews from developers, AI teams and startups."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r) => (
            <li key={r.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-6">
                <div className="flex items-center justify-between">
                  <Stars />
                  <Quote className="h-5 w-5 text-ink/15" aria-hidden />
                </div>
                <blockquote className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-ink">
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
      </div>
    </section>
  );
}
