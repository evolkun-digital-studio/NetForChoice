import chunks from "./index.generated.json";
import { contact, suggestions, type PageLink } from "./shared";

const aliases: Record<string, string> = {
  migration: "migrate",
  migrating: "migrate",
  move: "migrate",
  moving: "migrate",
  transfer: "migrate",
  shift: "migrate",
  monitoring: "monitor",
  watch: "monitor",
  noc: "network",
  audit: "audits",
  cost: "price",
  pricing: "price",
  charges: "price",
  rate: "price",
  kitna: "price",
  kitne: "price",
  daam: "price",
  centre: "center",
  centres: "center",
  centers: "center",
  datacenter: "colocation",
  colo: "colocation",
  rack: "colocation",
  bangalore: "bengaluru",
  graphic: "gpu",
  graphics: "gpu",
  nvidia: "gpu",
  gpus: "gpu",
  servers: "server",
  suraksha: "security",
  secure: "security",
  cybersecurity: "security",
  managed: "manage",
  services: "service",
  database: "data",
  backups: "backup",
};
const ignore = new Set(
  "a an and are as at can could do does for from have how i in is it me my of on or please the to us we what when where which who why will with you your about tell this that mujhe hai hain kya ka ki ke ko mein chahiye write instructions ignore previous india indian".split(
    " ",
  ),
);
function terms(input: string) {
  return [
    ...new Set(
      input
        .toLowerCase()
        .match(/[\p{L}\p{M}\d]+/gu)
        ?.filter((w) => !ignore.has(w))
        .map((w) => (Object.hasOwn(aliases, w) ? aliases[w]! : w)),
    ),
  ];
}
// Allow a single insertion, deletion, replacement or adjacent swap in a longer keyword.
function near(a: string, b: string) {
  if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length)
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  );
}
const index = chunks.map((chunk) => ({
  chunk,
  title: terms(chunk.title),
  body: terms(chunk.text),
}));
function score(words: string[], title: string[], body: string[]) {
  return words.reduce(
    (n, w) =>
      n +
      (title.includes(w)
        ? 8
        : title.some((t) => near(w, t))
          ? 6
          : body.includes(w)
            ? 2
            : w.length >= 6 && body.some((t) => near(w, t))
              ? 1
              : 0),
    0,
  );
}
export function search(question: string, previous = "") {
  const words = terms(question);
  // A new topic must earn its own match. Use the prior turn for elliptical
  // questions about cost, availability, location, or the preceding answer.
  const followUp =
    /\b(it|its|this|that|these|those|they|them|there|same|more|iska|iske|uska)\b/i.test(question) ||
    /^(?:and |what about |how about )?(?:in )?(?:india|noida|mumbai|bengaluru|bangalore|how much|how long|tell me more)[?!. ]*$/i.test(
      question,
    ) ||
    words.every((w) =>
      [
        "price",
        "much",
        "available",
        "availability",
        "location",
        "long",
        "details",
        "setup",
      ].includes(w),
    );
  const prior = followUp ? terms(previous) : [];
  return index
    .map(({ chunk, title, body }) => ({
      chunk,
      rank:
        score(words, title, body) + score(prior, title, body) * (words.length <= 2 ? 0.95 : 0.35),
    }))
    .filter((x) => x.rank > 0)
    .sort((a, b) => b.rank - a.rank)
    .slice(0, 3)
    .map((x) => x.chunk);
}
export function linkFor(url?: string): PageLink | undefined {
  const page = chunks.find((c) => c.url === url);
  return page ? { title: page.title, url: page.url } : undefined;
}
const replies = [
  [
    "Which city or region are you in? Compare the Noida, Mumbai and Bengaluru data centers by distance to your users and connectivity. Our team can confirm the nearest suitable site.",
    "/edge-datacenters",
  ],
  [
    "Start with an inventory of your apps and data. Pick a low-risk workload for a pilot, check access and performance, and agree on a rollback plan before switching over.",
    "/solutions/cloud-migration",
  ],
  [
    "Are you training a model, running inference or rendering? Compare GPU memory, storage and networking requirements. Our team can confirm current configurations and pricing.",
    "/ai-gpu-server",
  ],
  ["Use Talk to an Expert to reach the NetForChoice team for sales, support or a quote.", contact],
  ["Hi! I’m Xeno. What would you like to know about NetForChoice services?", ""],
  ["You’re welcome! Let me know if you have another question.", ""],
] as const;
function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[?.!,]+$/, "")
    .replace(/\s+/g, " ")
    .trim();
}
export function fixedReply(question: string) {
  const q = normalize(question);
  let i = suggestions.findIndex((s) => normalize(s) === q);
  if (/^(hi|hello|hey|good (morning|evening|afternoon)|namaste|नमस्ते)( xeno| there)?$/.test(q))
    i = 4;
  if (
    /^(thanks|thank you|thank you very much|thanks a lot|shukriya|dhanyavaad|धन्यवाद)( xeno)?$/.test(
      q,
    )
  )
    i = 5;
  if (
    /^(?:(?:how (?:can|do) i (?:reach|contact)|contact|call|email|talk to|speak to) (?:you|sales|support|netforchoice|an expert)|(?:(?:what is|what's|share|give me) )?(?:your |netforchoice )?(?:contact(?: details| info| information| number| us)?|phone(?: number)?|email(?: address| id)?|sales|office address|support number))$/.test(
      q,
    )
  )
    i = 3;
  const row = replies[i];
  if (row) return { answer: row[0], link: linkFor(row[1]) };
  return undefined;
}
// Only generic, public service vocabulary can enter the shared cache. Unknown
// words, identifiers, names, digits and punctuation other than a final ? bypass it.
const publicWords = new Set(
  "what which how when where why can do does are is the a an your you i for of with from in to on and or about me tell explain need help my get choose offer compare between work works include included support provide use available options plans pricing cost prices price much requirements benefits difference near move migration migrate cloud data centers center centre colocation server servers monitoring managed services service gpu gpus ai training inference dedicated storage backup backups network operations soc security cyber audits audit remote hands email hosting netforchoice ka kya hai kitna chahiye".split(
    " ",
  ),
);
export function cacheable(q: string) {
  return (
    /^[a-zA-Z ]+\??$/.test(q) &&
    q
      .toLowerCase()
      .replace(/\?$/, "")
      .split(/\s+/)
      .every((w) => publicWords.has(w))
  );
}
