import type { Metadata } from "next";
import { routeMetadata } from "@/lib/route-metadata";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { FloatingWidgets } from "@/components/sections/FloatingWidgets";
import {
  EdgeCertifications,
  EdgeChecklist,
  EdgeColocation,
  EdgeCompare,
  EdgeConsultation,
  EdgeCustomerReviews,
  EdgeEvents,
  EdgeFaqs,
  EdgeGuides,
  EdgeHero,
  EdgeIndustries,
  EdgeInfrastructure,
  EdgeLocations,
  EdgeServices,
  EdgeWhyChoose,
} from "@/components/sections/edge/EdgeSections";
import { BRAND } from "@/lib/brand";

const TITLE = `Tier III data centers in India — ${BRAND.full}`;
const DESCRIPTION =
  "Colocation and managed services in Tier III facilities in Noida, Mumbai and Bengaluru with a 99.99% uptime SLA.";

export default function EdgePage() {
  return (
    <>
      <Header />
      <main>
        <EdgeHero />
        <EdgeLocations />
        <EdgeServices />
        <EdgeColocation />
        <EdgeInfrastructure />
        <EdgeWhyChoose />
        <EdgeCertifications />
        <EdgeChecklist />
        <EdgeCompare />
        <EdgeIndustries />
        <EdgeCustomerReviews />
        <EdgeEvents />
        <EdgeFaqs />
        <EdgeConsultation />
        <EdgeGuides />
      </main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}

export const metadata: Metadata = routeMetadata({
  meta: [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
