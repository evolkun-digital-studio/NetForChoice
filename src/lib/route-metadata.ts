import type { Metadata } from "next";
interface Head {
  meta: { title?: string; name?: string; property?: string; content?: string }[];
  links?: { rel: string; href: string }[];
}
export function routeMetadata(head: Head): Metadata {
  const result: Metadata = {};
  const og: Record<string, string> = { siteName: "NetForChoice", type: "website" };
  for (const tag of head.meta) {
    if (tag.title) result.title = tag.title;
    if (tag.name === "description") result.description = tag.content ?? "";
    if (tag.name === "robots") result.robots = tag.content ?? "";
    if (tag.name === "twitter:card") result.twitter = { card: "summary_large_image" };
    if (tag.property?.startsWith("og:")) og[tag.property.slice(3)] = tag.content ?? "";
  }
  result.openGraph = og;
  const canonical = head.links?.find((link) => link.rel === "canonical");
  if (canonical) result.alternates = { canonical: canonical.href };
  return result;
}
