import type { Metadata } from "next";
import { routeMetadata } from "@/lib/route-metadata";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { FloatingWidgets } from "@/components/sections/FloatingWidgets";
import {
  About,
  Certifications,
  Colocation,
  Faq,
  Footprint,
  Hero,
  News,
  Support,
  Testimonials,
} from "@/components/sections/home/HomeSections";
import { BRAND } from "@/lib/brand";

const TITLE = `${BRAND.full} — AI-ready data center infrastructure`;
const DESC =
  "Secure, scalable colocation and GPU infrastructure for mission-critical workloads across India, the Middle East and the US.";

export default function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Footprint />
        <Support />
        <Colocation />
        <Certifications />
        <Testimonials />
        <News />
        <Faq />
      </main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}

export const metadata: Metadata = routeMetadata({
  meta: [
    { title: TITLE },
    { name: "description", content: DESC },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESC },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  links: [{ rel: "canonical", href: "/" }],
});
