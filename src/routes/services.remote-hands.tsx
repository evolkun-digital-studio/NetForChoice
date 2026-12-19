import { createFileRoute } from "@tanstack/react-router";
import { serviceHead } from "@/components/sections/services/service-head";
import { ServicePage } from "@/components/sections/services/ServicePage";
import { page } from "@/components/sections/services/remote-hands";

export const Route = createFileRoute("/services/remote-hands")({
  head: () => serviceHead(page),
  component: () => <ServicePage page={page} />,
});
