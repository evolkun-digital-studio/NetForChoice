import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/sections/services/service-head";
import { ServicePage } from "@/components/sections/services/ServicePage";
import { page } from "@/components/sections/services/soc-as-a-service";

export const Route = createFileRoute("/services/soc-as-a-service")({
  head: () => serviceHead(page),
  component: () => <ServicePage page={page} />,
});
