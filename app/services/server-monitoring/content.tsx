"use client";
import { ServicePage } from "@/components/sections/services/ServicePage";
import { page } from "@/components/sections/services/server-monitoring";
export default function Content() {
  return <ServicePage page={page} />;
}
