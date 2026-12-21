/**
 * Screenshot-derived social proof for the home page: independent review-platform
 * ratings, customer logos and technology-partner badges. Kept as a browser-safe
 * data module so the copy and the ordering can change without touching layout.
 *
 * Ratings are sample figures for the pitch build — confirm each against the live
 * platform profile before this goes public.
 */
import {
  AcronisLogo,
  AdroitLogo,
  BmwLogo,
  CarTradeLogo,
  CpanelLogo,
  DellPartnerLogo,
  EcoRentLogo,
  GoogleLogo,
  GreenDustLogo,
  HostAdviceLogo,
  HostingSeekersLogo,
  MargErpLogo,
  MicrosoftPartnerLogo,
  PwcLogo,
  SunstarLogo,
  TrustpilotLogo,
  WebsitePlanetLogo,
  type BrandLogo,
} from "@/components/BrandLogos";

export type PlatformRating = {
  /** Platform name, shown under the score and used as the React key. */
  platform: string;
  /** Rating out of 5, formatted for display. */
  score: string;
  logo: BrandLogo;
  href: string;
};

export const PLATFORM_RATINGS: readonly PlatformRating[] = [
  { platform: "Google Reviews", score: "4.9", logo: GoogleLogo, href: "#testimonials" },
  { platform: "Trustpilot", score: "4.8", logo: TrustpilotLogo, href: "#testimonials" },
  { platform: "Website Planet", score: "4.8", logo: WebsitePlanetLogo, href: "#testimonials" },
  { platform: "HostingSeekers", score: "4.7", logo: HostingSeekersLogo, href: "#testimonials" },
  { platform: "HostAdvice", score: "4.6", logo: HostAdviceLogo, href: "#testimonials" },
];

export type LogoEntry = { name: string; logo: BrandLogo };

export const CUSTOMER_LOGOS: readonly LogoEntry[] = [
  { name: "BMW", logo: BmwLogo },
  { name: "PwC", logo: PwcLogo },
  { name: "CarTrade.com", logo: CarTradeLogo },
  { name: "Marg ERP", logo: MargErpLogo },
  { name: "Sunstar", logo: SunstarLogo },
  { name: "GreenDust", logo: GreenDustLogo },
  { name: "Adroit Technical Services", logo: AdroitLogo },
  { name: "Eco Rent a Car", logo: EcoRentLogo },
];

export const PARTNER_LOGOS: readonly LogoEntry[] = [
  { name: "Dell PartnerDirect", logo: DellPartnerLogo },
  { name: "Microsoft Partner", logo: MicrosoftPartnerLogo },
  { name: "Acronis Authorized Partner", logo: AcronisLogo },
  { name: "cPanel", logo: CpanelLogo },
];
