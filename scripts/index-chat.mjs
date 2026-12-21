import { writeFile } from "node:fs/promises";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
// Bundle the actual page data; images are URL strings and never enter indexed text.
const entry = [
  ["edge", "edge/edge-content.ts"],
  ["gpu", "gpu/GpuSections.tsx"],
  ["home", "home/HomeSections.tsx"],
  ["links", "services/links.ts"],
  ["cyber", "enterprise/cyber-security.ts"],
  ...[
    "data-migration",
    "managed-services",
    "network-operations",
    "remote-hands",
    "security-audits",
    "server-monitoring",
    "soc-as-a-service",
    "cloud-migration",
  ].map((slug, i) => ["service" + i, "services/" + slug + ".ts"]),
];
const result = await build({
  stdin: {
    contents:
      entry
        .map(([name, path]) => `export * as ${name} from "./src/components/sections/${path}";`)
        .join("\n") + '\nexport * as contact from "./src/chat/shared.ts";',
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
  packages: "external",
  jsx: "automatic",
  alias: { "@": fileURLToPath(new URL("../src", import.meta.url)) },
  plugins: [
    {
      name: "asset-url",
      setup(b) {
        b.onResolve({ filter: /\.(jpg|png|webp|svg)\?url$/ }, (args) => ({
          path: args.path,
          namespace: "asset-url",
        }));
        b.onLoad({ filter: /.*/, namespace: "asset-url" }, (args) => ({
          contents: `export default ${JSON.stringify(args.path.replace("@/", "/src/").replace("?url", ""))};`,
          loader: "js",
        }));
      },
    },
  ],
});
const { mkdir } = await import("node:fs/promises");
await mkdir(".migration", { recursive: true });
const bundle = new URL("../.migration/chat-data.mjs", import.meta.url);
await writeFile(bundle, result.outputFiles[0].text);
const modules = await import(bundle.href + "?t=" + Date.now());
const sections = async (path) => modules[entry.find(([, value]) => value === path)[0]];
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
  const { contact } = modules.contact;
  add("Contact NetForChoice", contact, [
    "Contact our team about sales, support, quotes, current pricing or availability through the contact page.",
  ]);
  await writeFile("src/chat/index.generated.json", JSON.stringify(chunks, null, 2) + "\n");
  console.log("Indexed", chunks.length, "NetForChoice sections");
} finally {
  // No server or module watcher to close.
}
