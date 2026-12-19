import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/sections/services/service-head";
import { ServicePage } from "@/components/sections/services/ServicePage";
import { page } from "@/components/sections/services/network-operations";

export const Route = createFileRoute("/services/network-operations")({
  head: () => serviceHead(page),
  component: () => <ServicePage page={page} />,
});
