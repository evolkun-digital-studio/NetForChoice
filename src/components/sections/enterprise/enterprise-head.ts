import type { cyberSecurity } from "./cyber-security";

export function enterpriseHead({
  meta,
  hero,
  faq,
}: Pick<typeof cyberSecurity, "meta" | "hero" | "faq">) {
  const site = "https://www.netforchoice.com/";
  const url = new URL(meta.path, site).href;
  const graph = [
    {
      "@type": "Service",
      name: hero.title,
      url,
      description: meta.description,
      provider: { "@type": "Organization", name: "NetForChoice", url: site },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site },
        { "@type": "ListItem", position: 2, name: hero.name, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.answers.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ];
  return {
    meta: [
      { title: meta.title },
      { name: "description", content: meta.description },
      { property: "og:title", content: meta.title },
      { property: "og:description", content: meta.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      },
    ],
  };
}
