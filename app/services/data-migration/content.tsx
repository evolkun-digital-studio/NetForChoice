"use client";
import { ServicePage } from "@/components/sections/services/ServicePage";
import { page } from "@/components/sections/services/data-migration";
export default function Content() {
  return <ServicePage page={page} />;
}
