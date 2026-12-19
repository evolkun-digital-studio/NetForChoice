import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { FloatingWidgets } from "@/components/sections/FloatingWidgets";
import {
  Deploy, GpuBenefits, GpuCompare, GpuCompute, GpuHero, GpuPlans, GpuReviews, Innovation, WhyChoose,
} from "@/components/sections/gpu/GpuSections";
import { BRAND } from "@/lib/brand";

const TITLE = `Cloud GPU servers — ${BRAND.cloud}`;
const DESC = "Fast, secure and scalable GPU infrastructure for AI training, inference, SaaS and high-performance computing.";

export const Route = createFileRoute("/ai-gpu-server")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GpuPage,
});

function GpuPage() {
  return (
    <>
      <Header />
      <main>
        <GpuHero />
        <WhyChoose />
        <GpuPlans />
        <GpuCompare />
        <GpuCompute />
        <Innovation />
        <Deploy />
        <GpuBenefits />
        <GpuReviews />
      </main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}
