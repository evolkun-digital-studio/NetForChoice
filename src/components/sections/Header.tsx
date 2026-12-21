"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu as MenuIcon, User, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";
import { LANGUAGES, restoreLanguage, setLanguage, type Language } from "@/lib/translate";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MENUS, NAV_LINKS, RESOURCE_RAIL_DESC, type Menu, type Promo } from "./nav-data";

export function Logo({
  dark = true,
  network = false,
  size = "default",
}: {
  dark?: boolean;
  network?: boolean;
  size?: "default" | "header" | "footer";
}) {
  const isNetworkLogo = network;
  return (
    <a
      href="/"
      className="notranslate flex shrink-0 items-center"
      translate="no"
      aria-label={`${BRAND.full} home`}
    >
      <img
        src={
          isNetworkLogo
            ? "/logo.svg"
            : dark
              ? "/netforchoice-logo-dark.svg"
              : "/netforchoice-logo-light.svg"
        }
        alt={BRAND.full}
        width={isNetworkLogo ? 1195 : 401}
        height={isNetworkLogo ? 262 : 112}
        className={cn(
          "h-auto max-w-full",
          isNetworkLogo ? (size === "footer" ? "w-[190px]" : "w-[170px]") : "w-[220px]",
        )}
      />
    </a>
  );
}

export function PromoArt({ art }: { art: Promo["art"] }) {
  if (art === "book")
    return (
      <div className="relative mx-auto h-28 w-44" aria-hidden>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute bottom-0 h-20 w-28 rounded-xl border border-[#111111]/15 bg-white backdrop-blur"
            style={{ left: i * 24, transform: `rotate(${(i - 1) * 8}deg)` }}
          />
        ))}
      </div>
    );
  if (art === "chart")
    return (
      <svg viewBox="0 0 180 100" className="mx-auto h-28 w-48" aria-hidden>
        <rect x="4" y="4" width="172" height="92" rx="12" fill="#F6F6F3" stroke="#E8E8E8" />
        <path
          d="M16 78 L50 60 L80 66 L112 38 L140 44 L166 18"
          fill="none"
          stroke="#0048E0"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  return (
    <div className="relative mx-auto h-28 w-44" aria-hidden>
      <div className="absolute inset-x-4 top-3 h-20 rounded-2xl border border-[#111111]/15 bg-white" />
      <div className="absolute inset-x-0 top-8 h-20 rounded-2xl border border-[#111111]/15 bg-white backdrop-blur">
        <div className="mx-4 mt-4 grid grid-cols-6 gap-1.5">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className={cn("h-2 rounded-sm", i % 5 === 0 ? "bg-[#0048E0]" : "bg-[#111111]/15")}
            />
          ))}
        </div>
      </div>
      <span className="absolute -right-1 top-0 grid h-9 w-9 place-items-center rounded-full bg-[#0048E0] text-xs font-medium text-white">
        3×
      </span>
    </div>
  );
}

function PromoCard({ promo, onNavigate }: { promo: Promo; onNavigate: () => void }) {
  return (
    <a
      href={promo.href}
      onClick={onNavigate}
      className="group flex h-full min-h-[300px] flex-col rounded-2xl border border-[#E8E8E8] bg-[#F6F6F3] p-5 text-[#111111]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.08em]">{promo.tag}</span>
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
      <div className="flex flex-1 items-center py-6">
        <PromoArt art={promo.art} />
      </div>
      <p className="text-lg leading-snug">{promo.title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-[#6A6A72]">{promo.text}</p>
      <span className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg bg-[#0048E0] text-sm font-medium text-white">
        {promo.cta}
      </span>
    </a>
  );
}

function MegaPanel({ menu, onNavigate }: { menu: Menu; onNavigate: () => void }) {
  const [active, setActive] = useState(0);
  const group = menu.rail[active] ?? menu.rail[0]!;
  const resourcesItems = menu.rail[0]!.items;

  return (
    <div className="container-x">
      <div className="grid gap-6 rounded-b-2xl border border-t-0 border-[#E8E8E8] bg-white p-4 text-[#111111] xl:grid-cols-[220px_minmax(0,1fr)_auto] xl:p-5">
        {menu.plainRail ? (
          <ul className="flex flex-col gap-1 xl:border-r xl:border-[#E8E8E8] xl:pr-5">
            {menu.rail.map((g) => (
              <li key={g.label}>
                <a
                  href="/"
                  onClick={onNavigate}
                  className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F6F6F3]"
                >
                  <span className="block text-sm text-[#111111]">{g.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#6A6A72]">
                    {RESOURCE_RAIL_DESC[g.label]}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <ul
            className="flex flex-col gap-1 xl:border-r xl:border-[#E8E8E8] xl:pr-5"
            role="tablist"
            aria-orientation="vertical"
            aria-label={`${menu.label} categories`}
          >
            {menu.rail.map((g, i) => (
              <li key={g.label}>
                <button
                  type="button"
                  role="tab"
                  id={`category-${i}`}
                  aria-controls="category-content"
                  tabIndex={i === active ? 0 : -1}
                  onKeyDown={(event) => {
                    const count = menu.rail.length;
                    const indices: Record<string, number> = {
                      ArrowDown: (i + 1) % count,
                      ArrowUp: (i + count - 1) % count,
                      Home: 0,
                      End: count - 1,
                    };
                    const next = indices[event.key];
                    if (next === undefined) return;
                    event.preventDefault();
                    document.getElementById(`category-${next}`)?.focus();
                  }}
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-normal transition-colors",
                    i === active
                      ? "bg-[#F6F6F3] text-[#0048E0]"
                      : "text-[#111111] hover:text-[#0048E0]",
                  )}
                >
                  {g.icon && <g.icon className="h-4 w-4" aria-hidden />}
                  {g.label}
                </button>
              </li>
            ))}
          </ul>
        )}

        <div
          {...(!menu.plainRail && {
            id: "category-content",
            role: "tabpanel",
            "aria-labelledby": `category-${active}`,
          })}
          className={cn("min-w-0 py-1", !menu.promo && "xl:col-span-2")}
        >
          <ul
            className={cn("grid gap-x-8 gap-y-5 sm:grid-cols-2", !menu.promo && "xl:grid-cols-3")}
          >
            {(menu.plainRail ? resourcesItems : group.items).map((it) => (
              <li key={it.title}>
                <a href={it.href} onClick={onNavigate} className="group block">
                  <span className="flex items-center gap-2 text-sm font-normal text-[#111111] group-hover:text-[#0048E0]">
                    {it.title}
                    {it.tag && (
                      <span className="rounded-md bg-iris/25 px-1.5 py-0.5 text-[0.65rem] text-[#044DE3]">
                        {it.tag}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#6A6A72]">
                    {it.desc}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {!menu.plainRail && group.sub && (
            <div className="mt-6 border-t border-[#E8E8E8] pt-5">
              <p className="text-[0.68rem] uppercase tracking-[0.08em] text-[#6A6A72]">
                {group.sub.label}
              </p>
              <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {group.sub.items.map((it) => (
                  <li key={it.title}>
                    <a href={it.href} onClick={onNavigate} className="group block">
                      <span className="flex items-center gap-2 text-sm font-normal text-[#111111] group-hover:text-[#0048E0]">
                        {it.title}
                        {it.tag && (
                          <span className="rounded-md bg-iris/25 px-1.5 py-0.5 text-[0.65rem] text-[#044DE3]">
                            {it.tag}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#6A6A72]">
                        {it.desc}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {menu.promo && (
          <div className="hidden w-[250px] xl:block">
            <PromoCard promo={menu.promo} onNavigate={onNavigate} />
          </div>
        )}
      </div>
    </div>
  );
}

// Desktop nav item: regular weight on every state so hover/active never shifts the text.
const NAV_ITEM =
  "whitespace-nowrap py-2 text-[15px] font-normal tracking-normal transition-colors duration-200 ease-[ease]";

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [language, setCurrentLanguage] = useState<Language>(LANGUAGES[0]!);

  // Re-apply the saved language (cookie/localStorage) on every page load.
  useEffect(() => {
    setCurrentLanguage(restoreLanguage());
  }, []);

  const chooseLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    setDrawer(false);
    setLanguage(lang).catch(() => {
      /* translator blocked or offline: keep the page in English */
    });
  };

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && (open || drawer)) {
        setOpen(null);
        setDrawer(false);
        opener.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, drawer]);

  const openMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };
  const activeMenu = MENUS.find((m) => m.label === open);

  // Highlight the current page: an exact path+hash match wins, else the plain path match.
  const [activeHref, setActiveHref] = useState<string | null>(null);
  useEffect(() => {
    const update = () => {
      const { pathname, hash } = window.location;
      const match =
        NAV_LINKS.find((l) => l.href === pathname + hash) ??
        NAV_LINKS.find((l) => l.href === pathname);
      setActiveHref(match?.href ?? null);
    };
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-[#E8E8E8] bg-white"
        onMouseLeave={scheduleClose}
      >
        <div className="container-x max-w-[1600px] flex h-16 items-center justify-between gap-4 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Logo network size="header" />
          <nav aria-label="Main" className="hidden xl:block xl:justify-self-center">
            <ul className="flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const isActive = link.href === activeHref;
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        NAV_ITEM,
                        isActive
                          ? "text-[#044DE3] underline decoration-2 underline-offset-[6px]"
                          : "text-[#334155] hover:text-[#044DE3]",
                      )}
                      onMouseEnter={scheduleClose}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
              {MENUS.map((m) => (
                <li key={m.label}>
                  <button
                    type="button"
                    aria-expanded={open === m.label}
                    aria-haspopup="true"
                    onMouseEnter={() => openMenu(m.label)}
                    onClick={(event) => {
                      opener.current = event.currentTarget;
                      if (open === m.label && event.detail) return setOpen(null);
                      openMenu(m.label);
                      if (!event.detail)
                        requestAnimationFrame(() =>
                          document
                            .querySelector<HTMLElement>(
                              "#mega-panel [aria-selected=true], #mega-panel a",
                            )
                            ?.focus(),
                        );
                    }}
                    className={cn(
                      NAV_ITEM,
                      "flex items-center gap-1",
                      open === m.label ? "text-[#044DE3]" : "text-[#334155] hover:text-[#044DE3]",
                    )}
                  >
                    {m.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 text-[#64748B] transition-transform",
                        open === m.label && "rotate-180",
                      )}
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3 xl:justify-self-end">
            <LanguageSwitcher
              current={language}
              onSelect={chooseLanguage}
              className="hidden md:block"
            />
            <a
              href="/login"
              aria-label="Login"
              className="grid h-10 w-10 place-items-center rounded-full text-[#111111] transition-colors duration-150 hover:bg-[#F6F6F3] hover:text-[#0048E0]"
            >
              <User className="h-[18px] w-[18px]" />
            </a>
            <button
              type="button"
              onClick={(event) => {
                opener.current = event.currentTarget;
                setDrawer(true);
                requestAnimationFrame(() =>
                  document.querySelector<HTMLElement>('aside [aria-label="Close menu"]')?.focus(),
                );
              }}
              className="grid h-10 w-10 place-items-center rounded-full text-[#111111] transition-colors duration-150 hover:bg-[#F6F6F3] hover:text-[#0048E0] xl:hidden"
              aria-label="Open menu"
              aria-expanded={drawer}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {activeMenu && (
            <motion.div
              key={activeMenu.label}
              id="mega-panel"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-0 top-16 hidden xl:block"
              onMouseEnter={() => openMenu(activeMenu.label)}
            >
              <MegaPanel menu={activeMenu} onNavigate={() => setOpen(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {activeMenu && (
          <motion.div
            className="fixed inset-0 top-16 z-40 hidden bg-black/10 xl:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            aria-hidden
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {drawer && (
          <motion.aside
            data-lenis-prevent
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white text-[#111111] xl:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile menu"
          >
            <div className="container-x flex h-16 shrink-0 items-center justify-between">
              <Logo network size="header" />
              <div className="flex items-center gap-2">
                <LanguageSwitcher current={language} onSelect={chooseLanguage} variant="sheet" />
                <button
                  type="button"
                  onClick={() => setDrawer(false)}
                  className="grid h-10 w-10 place-items-center rounded-full transition-colors duration-150 hover:bg-[#F6F6F3] hover:text-[#0048E0]"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <nav aria-label="Mobile" className="container-x flex-1 pb-10">
              <a
                href="/login"
                onClick={() => setDrawer(false)}
                className="flex min-h-14 items-center gap-2 border-b border-[#E8E8E8] text-lg font-medium transition-colors duration-150 hover:text-[#0048E0]"
              >
                <User className="size-4" aria-hidden />
                Login
              </a>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setDrawer(false)}
                  className="flex min-h-14 items-center border-b border-[#E8E8E8] text-lg font-medium transition-colors duration-150 hover:text-[#0048E0]"
                >
                  {link.label}
                </a>
              ))}
              {MENUS.map((m) => (
                <div key={m.label} className="border-b border-[#E8E8E8]">
                  <button
                    type="button"
                    onClick={() => setMobileSection(mobileSection === m.label ? null : m.label)}
                    aria-expanded={mobileSection === m.label}
                    className="flex min-h-14 w-full items-center justify-between text-lg font-medium transition-colors duration-150 hover:text-[#0048E0]"
                  >
                    {m.label}
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 transition-transform",
                        mobileSection === m.label && "rotate-180",
                      )}
                    />
                  </button>
                  {mobileSection === m.label && (
                    <ul className="space-y-4 pb-5">
                      {m.rail
                        .flatMap((g) => [...g.items, ...(g.sub?.items ?? [])])
                        .map((it) => (
                          <li key={it.title}>
                            <a href={it.href} onClick={() => setDrawer(false)} className="block">
                              <span className="text-sm">{it.title}</span>
                              <span className="mt-0.5 block text-xs text-[#6A6A72]">{it.desc}</span>
                            </a>
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              ))}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
