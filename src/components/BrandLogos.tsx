/**
 * Recreations of third-party review-platform, customer and technology-partner
 * marks, drawn as inline SVG + styled text so they stay crisp at any size and
 * need no binary assets. Each logo renders inside a shared shell, so callers
 * only control the wrapper and a row of logos stays optically balanced.
 *
 * These are likenesses for a pitch build. Swap in the official asset files
 * before anything ships publicly.
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BrandLogo = (props: { className?: string }) => ReactNode;

function Mark({
  className,
  children,
  label,
}: {
  className?: string | undefined;
  children: ReactNode;
  label: string;
}) {
  return (
    <span
      role="img"
      aria-label={label}
      className={cn("flex items-center gap-1.5 leading-none", className)}
    >
      {children}
    </span>
  );
}

/* ---------------- Review platforms ---------------- */

const GOOGLE_LETTERS: readonly (readonly [string, string])[] = [
  ["G", "#4285F4"],
  ["o", "#EA4335"],
  ["o", "#FBBC05"],
  ["g", "#4285F4"],
  ["l", "#34A853"],
  ["e", "#EA4335"],
];

export const GoogleLogo: BrandLogo = ({ className }) => (
  <Mark label="Google" className={className}>
    <span className="text-[1.6rem] font-medium tracking-[-0.02em]">
      {GOOGLE_LETTERS.map(([ch, fill], i) => (
        <span key={i} style={{ color: fill }}>
          {ch}
        </span>
      ))}
    </span>
  </Mark>
);

export const TrustpilotLogo: BrandLogo = ({ className }) => (
  <Mark label="Trustpilot" className={className}>
    <svg viewBox="0 0 32 32" className="h-[1.55rem] w-[1.55rem]" aria-hidden>
      <rect width="32" height="32" rx="4" fill="#00B67A" />
      <path
        d="M16 6.5l2.74 6.03 6.26.62-4.7 4.3 1.35 6.55L16 20.6l-5.65 3.4 1.35-6.55-4.7-4.3 6.26-.62z"
        fill="#fff"
      />
    </svg>
    <span className="text-[1.4rem] font-medium tracking-[-0.025em] text-[#191919]">Trustpilot</span>
  </Mark>
);

export const WebsitePlanetLogo: BrandLogo = ({ className }) => (
  <Mark label="Website Planet" className={className}>
    <svg viewBox="0 0 36 32" className="h-[1.5rem] w-auto" aria-hidden>
      <circle cx="16" cy="16" r="10" fill="#6C3BE8" />
      <path
        d="M8.5 20.5c3 2.2 7.4 3 11 1.6"
        stroke="#B9A6F5"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse
        cx="17"
        cy="16.5"
        rx="17"
        ry="5.4"
        fill="none"
        stroke="#2BB3F2"
        strokeWidth="2.2"
        transform="rotate(-20 17 16.5)"
      />
    </svg>
    <span className="flex flex-col text-[0.7rem] font-semibold uppercase leading-[1.05] tracking-[0.03em] text-[#6C3BE8]">
      <span>Website</span>
      <span className="text-[#2BB3F2]">Planet</span>
    </span>
  </Mark>
);

export const HostingSeekersLogo: BrandLogo = ({ className }) => (
  <Mark label="HostingSeekers" className={className}>
    <svg viewBox="0 0 32 32" className="h-[1.45rem] w-[1.45rem]" aria-hidden>
      <circle cx="16" cy="16" r="14" fill="none" stroke="#E01B24" strokeWidth="3" />
      <path d="M11 9.5v13M21 9.5v13M11 16h10" stroke="#111" strokeWidth="3" strokeLinecap="round" />
    </svg>
    <span className="flex flex-col items-start leading-[1.05]">
      <span className="text-[0.72rem] font-bold uppercase tracking-[0.06em] text-[#111]">
        Hosting
      </span>
      <span className="mt-px bg-[#E01B24] px-[3px] py-px text-[0.58rem] font-bold uppercase tracking-[0.16em] text-white">
        Seekers
      </span>
    </span>
  </Mark>
);

export const HostAdviceLogo: BrandLogo = ({ className }) => (
  <Mark label="HostAdvice" className={className}>
    <svg viewBox="0 0 32 28" className="h-[1.45rem] w-auto" aria-hidden>
      <path
        d="M6 20c-2.5-1.6-3.6-4.6-2.4-7.4C5 8.6 9.4 6 14 6c5.2 0 9.6 2.8 11.4 6.8 1.2 2.7.2 5.7-2.3 7.4z"
        fill="#F7941E"
      />
      <circle cx="11" cy="13" r="2.4" fill="#fff" />
      <circle cx="11.7" cy="13" r="1.2" fill="#1B1B1B" />
      <path
        d="M5 19.5c2 3 6 5 10.5 5 3 0 5.8-.9 7.9-2.4"
        stroke="#1B4F8A"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
    <span className="text-[1.25rem] font-semibold tracking-[-0.03em] text-[#1B1B1B]">
      hostadvice.
    </span>
  </Mark>
);

/* ---------------- Customers ---------------- */

export const BmwLogo: BrandLogo = ({ className }) => (
  <Mark label="BMW" className={className}>
    <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden>
      <circle cx="32" cy="32" r="31" fill="#111" />
      <circle cx="32" cy="32" r="22" fill="#fff" />
      <path d="M32 10a22 22 0 0 1 22 22H32z" fill="#4C9FD6" />
      <path d="M32 54a22 22 0 0 1-22-22h22z" fill="#4C9FD6" />
      <circle cx="32" cy="32" r="22" fill="none" stroke="#111" strokeWidth="1.5" />
      <text
        x="32"
        y="8.8"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fill="#fff"
        fontFamily="inherit"
      >
        BMW
      </text>
    </svg>
  </Mark>
);

export const PwcLogo: BrandLogo = ({ className }) => (
  <Mark label="PwC" className={cn("flex-col items-start gap-1", className)}>
    <svg viewBox="0 0 58 22" className="h-[0.9rem] w-auto" aria-hidden>
      <path d="M0 14h12v8H0z" fill="#E0301E" />
      <path d="M14 8h12v14H14z" fill="#EB8C00" />
      <path d="M28 2h12v20H28z" fill="#D04A02" />
      <path d="M42 9h12v13H42z" fill="#DC6900" />
    </svg>
    <span className="text-[1.1rem] font-bold tracking-[-0.045em] text-[#111]">pwc</span>
  </Mark>
);

export const CarTradeLogo: BrandLogo = ({ className }) => (
  <Mark label="CarTrade.com" className={className}>
    <span className="flex items-center text-[1.05rem] font-semibold tracking-[-0.03em] text-[#1B1B1B]">
      <span>Car</span>
      <span className="mx-px grid h-[1.2rem] w-[1.2rem] place-items-center rounded-full bg-[#E3262E] text-[0.8rem] font-bold text-white">
        T
      </span>
      <span>rade</span>
      <span className="ml-0.5 text-[0.7rem] font-normal text-[#5A5A5A]">.com</span>
    </span>
  </Mark>
);

export const MargErpLogo: BrandLogo = ({ className }) => (
  <Mark label="Marg ERP 9+" className={cn("flex-col items-stretch gap-0", className)}>
    <span className="border border-[#C9C9C9] px-2 pb-px pt-0.5 text-center leading-[1.05]">
      <span className="block text-[1rem] font-bold tracking-[-0.03em] text-[#E3262E]">Marg</span>
      <span className="block text-[0.38rem] uppercase tracking-[0.02em] text-[#2A2A6A]">
        The Business Backbone
      </span>
    </span>
    <span className="bg-[#1F7A3F] px-2 py-0.5 text-center text-[0.6rem] font-semibold text-white">
      Marg ERP 9+
    </span>
  </Mark>
);

export const SunstarLogo: BrandLogo = ({ className }) => (
  <Mark label="Sunstar" className={className}>
    <svg viewBox="0 0 26 20" className="h-[1.05rem] w-auto" aria-hidden>
      <path d="M1 11c4-6 16-6 21-1-5 6-17 6-21 1z" fill="#E3262E" />
      <circle cx="11" cy="10" r="3.4" fill="#111" />
      <path
        d="M22 2c3 2.4 3.4 6 2 8.6"
        stroke="#2BA84A"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
    <span className="text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-[#E3262E]">
      Sunstar
    </span>
  </Mark>
);

export const GreenDustLogo: BrandLogo = ({ className }) => (
  <Mark label="GreenDust" className={className}>
    <span className="text-[1.15rem] font-bold tracking-[-0.03em] text-[#1F8A3B]">
      GreenDust<sup className="align-super text-[0.5rem] font-normal">&trade;</sup>
    </span>
  </Mark>
);

export const AdroitLogo: BrandLogo = ({ className }) => (
  <Mark
    label="Adroit Technical Services"
    className={cn("flex-col items-center gap-0.5", className)}
  >
    <span className="flex items-center gap-1">
      <svg viewBox="0 0 22 16" className="h-[0.9rem] w-auto" aria-hidden>
        <path d="M1 14 11 1l10 13z" fill="#F2B312" />
        <path d="M6 14 11 6l5 8z" fill="#fff" />
      </svg>
      <span className="text-[1rem] font-bold tracking-[-0.03em] text-[#1B1B1B]">adroit</span>
    </span>
    <span className="text-[0.38rem] text-[#5A5A5A]">adroit technical services pvt. ltd.</span>
  </Mark>
);

export const EcoRentLogo: BrandLogo = ({ className }) => (
  <Mark label="Eco Rent a Car" className={cn("flex-col items-start gap-0", className)}>
    <span className="flex items-center gap-1">
      <svg viewBox="0 0 18 14" className="h-[0.85rem] w-auto" aria-hidden>
        <path
          d="M17 3C12 1 4 2 1 7c3 1.6 7 1.4 9.4-.6"
          fill="none"
          stroke="#2BA84A"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M1 11c4 2.2 11 1.6 15-2.6"
          fill="none"
          stroke="#E3262E"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[1rem] font-bold tracking-[-0.03em] text-[#E3262E]">ECO</span>
    </span>
    <span className="text-[0.56rem] font-semibold uppercase tracking-[0.12em] text-[#E3262E]">
      Rent a Car
    </span>
  </Mark>
);

/* ---------------- Technology partners ---------------- */

export const DellPartnerLogo: BrandLogo = ({ className }) => (
  <Mark label="Dell PartnerDirect" className={className}>
    <svg viewBox="0 0 34 34" className="h-[1.65rem] w-[1.65rem]" aria-hidden>
      <circle cx="17" cy="17" r="16" fill="none" stroke="#0076CE" strokeWidth="2" />
      <text
        x="17"
        y="21.5"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        fill="#0076CE"
        fontFamily="inherit"
      >
        DELL
      </text>
    </svg>
    <span className="ml-0.5 border-l border-[#D4D4D4] pl-2 text-[0.78rem] font-medium text-[#1B1B1B]">
      PartnerDirect
    </span>
  </Mark>
);

export const MicrosoftPartnerLogo: BrandLogo = ({ className }) => (
  <Mark label="Microsoft Partner, Cloud Solutions Provider" className={className}>
    <svg viewBox="0 0 24 24" className="h-[1.45rem] w-[1.45rem]" aria-hidden>
      <rect x="1" y="1" width="10" height="10" fill="#F25022" />
      <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
      <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
      <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
    </svg>
    <span className="flex flex-col leading-[1.2]">
      <span className="text-[0.8rem] font-medium text-[#1B1B1B]">Microsoft Partner</span>
      <span className="text-[0.58rem] text-[#5A5A5A]">Cloud Solutions Provider</span>
    </span>
  </Mark>
);

export const AcronisLogo: BrandLogo = ({ className }) => (
  <Mark label="Acronis Authorized Partner" className={cn("flex-col items-start gap-0", className)}>
    <span className="text-[1rem] font-semibold tracking-[-0.02em] text-[#1B1B1B]">Acronis</span>
    <span className="text-[0.7rem] text-[#0B7AC8]">Authorized Partner</span>
  </Mark>
);

export const CpanelLogo: BrandLogo = ({ className }) => (
  <Mark label="cPanel" className={className}>
    <span className="text-[1.25rem] font-bold tracking-[-0.03em] text-[#FF6C2C]">
      cPanel<sup className="align-super text-[0.5rem] font-normal">&reg;</sup>
    </span>
  </Mark>
);
