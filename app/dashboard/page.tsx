import type { Metadata } from "next";
import { routeMetadata } from "@/lib/route-metadata";

import Content from "./content";
export const metadata: Metadata = routeMetadata({
  meta: [
    { title: "Overview | NetForChoice customer portal" },
    { name: "robots", content: "noindex" },
  ],
});
export default function Page() {
  return <Content />;
}
