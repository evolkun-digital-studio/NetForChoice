"use client";

import { BRAND } from "@/lib/brand";
import { Facebook, Instagram, Linkedin, XIcon, Youtube } from "@/components/BrandIcons";
import { Logo } from "./Header";
import { serviceLinks } from "./services/links";

export const SOCIALS = [
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Facebook, label: "Facebook" },
  { icon: Instagram, label: "Instagram" },
  { icon: XIcon, label: "X" },
  { icon: Youtube, label: "YouTube" },
];

const COLUMNS = [
  { title: "Data centers", links: ["Noida", "Mumbai", "Bengaluru", "Dubai", "Abu Dhabi", "Texas"] },
  {
    title: "Products",
    links: [
      "Cloud GPU servers",
      "GPU clusters",
      "Colocation",
      "Dedicated servers",
      "Object storage",
      "Micro data center",
      "Backup and DR",
      "Secure vault",
    ],
  },
  { title: "Services", links: Object.keys(serviceLinks) },
  {
    title: "Help",
    links: [
      "Contact sales",
      "Support center",
      "System status",
      "Knowledge base",
      "API docs",
      "Report abuse",
    ],
  },
  {
    title: "Company",
    links: [
      "About us",
      "Careers",
      "Newsroom",
      "Customer stories",
      "Sustainability",
      "Partner program",
    ],
  },
];

const LEGAL = ["Privacy policy", "Terms of service", "Service level agreement", "Acceptable use"];
const BADGES = ["Tier III", "ISO 27001", "ISO 9001", "SOC 2", "PCI DSS"];

export function Footer() {
  return (
    <footer id="footer" className="border-t border-line bg-mist pb-28 text-ink">
      <div className="container-x pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm font-medium">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href={
                        Object.hasOwn(serviceLinks, l)
                          ? serviceLinks[l as keyof typeof serviceLinks]
                          : "#"
                      }
                      className="text-sm text-muted-foreground transition-colors hover:text-ink"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <Logo network size="footer" />
          <ul className="flex gap-1">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href="#"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-white"
                >
                  <s.icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2">
            {BADGES.map((b) => (
              <li
                key={b}
                className="rounded-md border border-line bg-white px-3 py-1.5 text-xs text-ink"
              >
                {b}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map((l) => (
              <li key={l}>
                <a href="#" className="text-sm text-ink hover:underline">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {BRAND.since}–2026 {BRAND.full}. Sample content prepared for a client pitch.
          </p>
          <p>
            <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="hover:text-ink">
              {BRAND.phone}
            </a>{" "}
            ·{" "}
            <a href={`mailto:${BRAND.email}`} className="hover:text-ink">
              {BRAND.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
