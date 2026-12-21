"use client";

import { MotionConfig } from "framer-motion";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { FloatingWidgets } from "../FloatingWidgets";
import {
  EnterpriseHero,
  Features,
  Process,
  Why,
  Questions,
  Closing,
} from "../enterprise/EnterpriseSections";
import { Signature, type SignatureContent } from "./Signature";
import { serviceLinks, type ServiceName } from "./links";

type Task = { name: string; detail: string };
export type ServiceContent = {
  name: ServiceName;
  title: string;
  intro: string;
  actions: [string, string];
  icon: LucideIcon;
  included: (Task & { icon: LucideIcon })[];
  signature: SignatureContent;
  steps: Task[];
  why: { title: string; paragraphs: string[]; points: string[] };
  answers: [string, string][];
  related: [ServiceName, string][];
  closing: string;
  prompt: string;
};

function ServiceDiagram({ page }: { page: ServiceContent }) {
  return (
    <div
      aria-hidden
      className="relative isolate mx-auto grid max-w-xl grid-cols-3 items-center justify-items-center gap-y-8 py-8"
    >
      <svg
        className="absolute inset-0 -z-10 h-full w-full text-iris"
        viewBox="0 0 300 300"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M50 65H95Q115 65 115 85V130Q115 150 135 150H165Q185 150 185 130V85Q185 65 205 65H250 M50 150H250 M50 235H95Q115 235 115 215V170Q115 150 135 150H165Q185 150 185 170V215Q185 235 205 235H250"
          stroke="currentColor"
          strokeOpacity=".35"
          vectorEffect="non-scaling-stroke"
        />
        {[65, 150, 235].map((y) => (
          <g key={y} fill="currentColor">
            <circle cx="90" cy={y} r="2" />
            <circle cx="210" cy={y} r="2" />
          </g>
        ))}
      </svg>
      <div className="col-start-2 row-start-1 row-end-4 grid size-20 place-items-center rounded-3xl border border-white bg-iris text-white shadow-lift ring-8 ring-iris-soft sm:size-28">
        <page.icon className="size-10 sm:size-14" strokeWidth={1.5} />
      </div>
      {page.included.map(({ name, icon: Icon }) => (
        <div
          key={name}
          className="grid size-16 place-items-center rounded-2xl border bg-white text-iris shadow-soft sm:size-20"
        >
          <Icon className="size-6 sm:size-8" strokeWidth={1.5} />
        </div>
      ))}
    </div>
  );
}

export function ServicePage({ page }: { page: ServiceContent }) {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="enterprise-page">
        <EnterpriseHero hero={{ ...page, facts: [] }}>
          <ServiceDiagram page={page} />
        </EnterpriseHero>
        <div className="border-t">
          <Features
            data={{ title: "What is included", items: page.included }}
            icons={page.included.map((item) => item.icon)}
          />
        </div>
        <Signature data={page.signature} />
        <Process data={{ title: "How it works", items: page.steps }} />
        <div className="border-t">
          <Why data={{ ...page.why, eyebrow: "Why NetForChoice", cta: page.actions[1] }} />
        </div>
        <Questions
          data={{
            eyebrow: "FAQs",
            title: "Frequently asked questions",
            text: "",
            answers: page.answers,
          }}
        />
        <Features
          data={{
            title: "Related services",
            items: page.related.map(([name, detail]) => ({
              name,
              detail,
              href: serviceLinks[name],
            })),
          }}
          icons={page.related.map(() => ArrowUpRight)}
        />
        <Closing
          data={{ title: page.closing, text: page.prompt, points: [] }}
          actions={[page.actions[0]]}
        />
      </main>
      <Footer />
      <FloatingWidgets />
    </MotionConfig>
  );
}
