import type { Metadata } from "next";
import { routeMetadata } from "@/lib/route-metadata";
import { cyberSecurity as page } from "@/components/sections/enterprise/cyber-security";
import { enterpriseHead } from "@/components/sections/enterprise/enterprise-head";
import Content from "./content";
export const metadata: Metadata = routeMetadata(enterpriseHead(page));
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: enterpriseHead(page).scripts[0]!.children }}
      />
      <Content />
    </>
  );
}
