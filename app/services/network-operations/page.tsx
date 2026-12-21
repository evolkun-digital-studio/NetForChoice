import type { Metadata } from "next";
import { routeMetadata } from "@/lib/route-metadata";
import { serviceHead } from "@/components/sections/services/service-head";
import Content from "./content";
import { page } from "@/components/sections/services/network-operations";

export const metadata: Metadata = routeMetadata(serviceHead(page));
export default function Page() {
  return <Content />;
}
