import { writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { fileURLToPath } from "node:url";

// Read the same exported data that feeds the pages, including modules with image imports.
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  resolve: { alias: { "@": fileURLToPath(new URL("../src", import.meta.url)) } },
  optimizeDeps: { noDiscovery: true },
});
const sections = (path) => vite.ssrLoadModule("/src/components/sections/" + path);
const chunks = [];
function add(title, url, parts, draft = false) {
  const prefix = draft ? "Draft overview only. Confirm scope and terms with the team. " : "";
  const length = (lines) => lines.join(" ").trim().split(/\s+/).length;
  // Keep related sentences and FAQ pairs intact. Overlap a short tail with the
  // preceding passage when a page is only slightly longer than one chunk.
  let start = 0;
  while (start < parts.length) {
    let end = start + 1;
    while (end < parts.length && length(parts.slice(start, end + 1)) <= (draft ? 190 : 200)) end++;
    if (end === parts.length) {
      while (start > 0 && length(parts.slice(start)) < 145) start--;
    }
    chunks.push({ title, url, text: prefix + parts.slice(start, end).join(" ") });
    start = end;
  }
}
const descriptions = (items) =>
  items.map((item) => (item.name ?? item.title) + ". " + (item.detail ?? item.text));
const faq = (items) => items.map(({ q, a }) => q + " " + a);
try {
  const { serviceLinks } = await sections("services/links.ts");
  const { cyberSecurity: c } = await sections("enterprise/cyber-security.ts");
  for (const url of Object.values(serviceLinks)) {
    if (url === c.meta.path) continue;
    const { page: p } = await sections("services/" + url.split("/").pop() + ".ts");
    add(
      p.title,
      url,
      [
        p.intro,
        ...descriptions(p.included),
        ...descriptions(p.steps),
        ...p.why.paragraphs,
        ...p.why.points,
        ...p.answers.map((pair) => pair.join(" ")),
      ],
      true,
    );
  }
  add(c.hero.title, c.meta.path, [
    c.hero.intro,
    ...[c.services, c.options, c.processSteps, c.threats, c.checklist, c.industries].flatMap((g) =>
      descriptions(g.items),
    ),
    ...c.why.paragraphs,
    ...c.faq.answers.map((pair) => pair.join(" ")),
  ]);
  const edge = await sections("edge/edge-content.ts");
  const gpu = await sections("gpu/GpuSections.tsx");
  const home = await sections("home/HomeSections.tsx");
  // Pitch prices, reviews, performance figures and dummy contact data are not offers.
  add(
    "Data centers and colocation",
    "/edge-datacenters",
    [
      ...edge.LOCATIONS.map((l) => l.title + " " + l.detail),
      ...edge.SERVICES.map((s) => s.title + " " + s.text).filter((t) => !/[₹0-9]/.test(t)),
      ...faq(edge.FAQS).filter((t) => !/sample|[0-9₹]|guarantee|every plan|will my data/i.test(t)),
    ],
    true,
  );
  add(
    "Cloud GPU servers for AI",
    "/ai-gpu-server",
    descriptions([...gpu.FEATURES, ...gpu.BENEFITS]),
    true,
  );
  add(
    "NetForChoice infrastructure FAQs",
    "/",
    faq(home.FAQS).filter((t) => !/sample|24×7/i.test(t)),
  );
  const { contact } = await vite.ssrLoadModule("/src/chat/shared.ts");
  add("Contact NetForChoice", contact, [
    "Contact our team about sales, support, quotes, current pricing or availability through the contact page.",
  ]);
  await writeFile("src/chat/index.generated.json", JSON.stringify(chunks, null, 2) + "\n");
  console.log("Indexed", chunks.length, "NetForChoice sections");
} finally {
  await vite.close();
}
