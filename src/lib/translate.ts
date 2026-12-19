// Browser-side language switching backed by the Google Translate Element widget.
// The widget's own UI is hidden (see styles.css); we drive its hidden <select>.

export type Language = { code: string; gt: string; label: string; native: string; rtl?: boolean };

export const LANGUAGES: Language[] = [
  { code: "EN", gt: "en", native: "English", label: "English" },
  { code: "HI", gt: "hi", native: "हिन्दी", label: "Hindi" },
  { code: "ZH", gt: "zh-CN", native: "中文", label: "Chinese Simplified" },
  { code: "AR", gt: "ar", native: "العربية", label: "Arabic", rtl: true },
  { code: "JA", gt: "ja", native: "日本語", label: "Japanese" },
  { code: "FR", gt: "fr", native: "Français", label: "French" },
  { code: "DE", gt: "de", native: "Deutsch", label: "German" },
  { code: "ES", gt: "es", native: "Español", label: "Spanish" },
  { code: "RU", gt: "ru", native: "Русский", label: "Russian" },
  { code: "PT", gt: "pt", native: "Português", label: "Portuguese" },
];

const STORAGE_KEY = "site-language";
const SCRIPT_ID = "google-translate-script";
const INCLUDED = LANGUAGES.map((l) => l.gt).join(",");

/** Brand names and technical terms that must stay in English. */
const PROTECTED_TERMS = [
  "NetForChoice",
  "Xeno",
  "ISO/IEC 27001",
  "ISO 27001",
  "SOC 2",
  "Tier III",
  "GPUs",
  "GPU",
];

export function findLanguage(gt: string | null | undefined) {
  return LANGUAGES.find((l) => l.gt === gt) ?? LANGUAGES[0]!;
}

function readCookie(name: string) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]!) : null;
}

/** Current language: saved choice first, then Google's own googtrans cookie ("/en/xx"). */
export function getSavedLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) return findLanguage(saved);
  } catch {
    /* storage blocked */
  }
  try {
    const cookie = readCookie("googtrans");
    if (cookie) return findLanguage(cookie.split("/")[2]);
  } catch {
    /* cookies blocked */
  }
  return LANGUAGES[0]!;
}

function saveLanguage(gt: string) {
  try {
    window.localStorage.setItem(STORAGE_KEY, gt);
  } catch {
    /* storage blocked: the googtrans cookie still carries the choice */
  }
}

function setGoogTransCookie(value: string | null) {
  try {
    const host = window.location.hostname;
    const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
    for (const domain of domains) {
      const d = domain ? `; domain=${domain}` : "";
      document.cookie = value
        ? `googtrans=${value}; path=/${d}`
        : `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
    }
  } catch {
    /* cookies blocked */
  }
}

/** Sets <html lang> and dir so Arabic mirrors the layout. */
export function applyDocumentLanguage(lang: Language) {
  const root = document.documentElement;
  root.lang = lang.gt;
  root.dir = lang.rtl ? "rtl" : "ltr";
}

/**
 * Wraps protected terms in `notranslate` spans. Runs only right before a non-English
 * translation, which mutates text nodes anyway, so English pages keep React's DOM untouched.
 */
function protectTerms(root: ParentNode = document.body) {
  const pattern = new RegExp(
    `(${PROTECTED_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")).join("|")})`,
    "g",
  );
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest(".notranslate, script, style, noscript, textarea, input")) {
        return NodeFilter.FILTER_REJECT;
      }
      pattern.lastIndex = 0;
      return pattern.test(node.nodeValue ?? "")
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    const parts = (node.nodeValue ?? "").split(pattern);
    const fragment = document.createDocumentFragment();
    parts.forEach((part, i) => {
      if (!part) return;
      if (i % 2 === 1) {
        const span = document.createElement("span");
        span.className = "notranslate";
        span.setAttribute("translate", "no");
        span.textContent = part;
        fragment.appendChild(span);
      } else {
        fragment.appendChild(document.createTextNode(part));
      }
    });
    node.replaceWith(fragment);
  }
}

type GoogleWindow = Window & {
  googleTranslateInit?: () => void;
  google?: { translate?: { TranslateElement?: new (opts: object, id: string) => unknown } };
};

let loading: Promise<HTMLSelectElement> | null = null;

/** Loads element.js once and resolves with Google's hidden language <select>. */
function loadTranslator(): Promise<HTMLSelectElement> {
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const w = window as GoogleWindow;
    let host = document.getElementById("google_translate_element");
    if (!host) {
      host = document.createElement("div");
      host.id = "google_translate_element";
      host.setAttribute("aria-hidden", "true");
      document.body.appendChild(host);
    }
    w.googleTranslateInit = () => {
      const Element = w.google?.translate?.TranslateElement;
      if (Element)
        new Element(
          { pageLanguage: "en", includedLanguages: INCLUDED, autoDisplay: false },
          "google_translate_element",
        );
    };
    if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateInit";
      script.async = true;
      script.onerror = () => {
        loading = null;
        reject(new Error("Google Translate failed to load"));
      };
      document.body.appendChild(script);
    }
    const started = Date.now();
    const poll = () => {
      const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
      if (combo && combo.options.length > 1) return resolve(combo);
      if (Date.now() - started > 15000) {
        loading = null;
        return reject(new Error("Google Translate did not initialise"));
      }
      window.setTimeout(poll, 150);
    };
    poll();
  });
  return loading;
}

async function translateTo(gt: string) {
  protectTerms();
  const combo = await loadTranslator();
  combo.value = gt;
  combo.dispatchEvent(new Event("change"));
}

/** Switches the page language. English restores the original page with a reload. */
export async function setLanguage(lang: Language) {
  saveLanguage(lang.gt);
  if (lang.gt === "en") {
    setGoogTransCookie(null);
    applyDocumentLanguage(lang);
    window.location.reload();
    return;
  }
  setGoogTransCookie(`/en/${lang.gt}`);
  applyDocumentLanguage(lang);
  await translateTo(lang.gt);
}

let initialised = false;

/**
 * Call once after the app has mounted (never during render). Loads the Google script a single
 * time, once the browser is idle, and re-applies a saved non-English choice. Later language
 * changes reuse the already-loaded widget instead of loading the script again.
 */
export function restoreLanguage(): Language {
  const lang = getSavedLanguage();
  applyDocumentLanguage(lang);
  if (initialised) return lang;
  initialised = true;
  if (lang.gt !== "en") setGoogTransCookie(`/en/${lang.gt}`);

  const start = () => {
    const work = lang.gt === "en" ? loadTranslator() : translateTo(lang.gt);
    work.catch(() => {
      /* offline or blocked: page stays in English */
    });
  };
  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 2000 });
  else window.setTimeout(start, 1);
  return lang;
}
