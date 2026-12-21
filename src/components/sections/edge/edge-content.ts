// Dummy content for the pitch build.
import {
  Award,
  Building2,
  ChartNoAxesCombined,
  Cloud,
  Cpu,
  DoorOpen,
  Factory,
  FileCheck,
  Film,
  Fingerprint,
  Flag,
  Gamepad2,
  GraduationCap,
  Headphones,
  HeartPulse,
  Hotel,
  Layers,
  Lock,
  MapPin,
  Megaphone,
  Network,
  Plug,
  RadioTower,
  Scan,
  Server,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Snowflake,
  Users,
  Zap,
} from "lucide-react";
import noida from "@/assets/edge-noida.jpg?url";
import mumbai from "@/assets/edge-mumbai.jpg?url";
import bengaluru from "@/assets/edge-bengaluru.jpg?url";
import racks from "@/assets/hero-datacenter.jpg?url";
import dedicated from "@/assets/network-corridor.jpg?url";
import managed from "@/assets/about-engineer.jpg?url";
import backup from "@/assets/fiber-cables.jpg?url";
import { BRAND } from "@/lib/brand";

export const LOCATIONS = [
  {
    title: "Noida",
    image: noida,
    text: "Our Delhi NCR site for enterprises, public sector and SaaS teams across North India.",
    detail: "Serves North India and Delhi NCR",
    stats: ["18 MW", "600 racks"],
  },
  {
    title: "Mumbai",
    image: mumbai,
    text: "Next to the country's main cable landing stations. A fit for BFSI, fintech and global platforms.",
    detail: "Serves West India and international traffic",
    stats: ["24 MW", "900 racks"],
  },
  {
    title: "Bengaluru",
    image: bengaluru,
    text: "Close to the startup and SaaS ecosystem, with high-density halls for AI racks.",
    detail: "Serves South India",
    stats: ["12 MW", "400 racks"],
  },
];

export const SERVICES = [
  {
    title: "Colocation",
    image: racks,
    icon: Server,
    text: "Racks, cages, private halls or a whole building. We run power, cooling and security; you keep control.",
    link: "Colocation options",
    href: "#colocation-options",
  },
  {
    title: "Dedicated servers",
    image: dedicated,
    icon: Server,
    text: "Xeon and EPYC servers with NVMe and full root access, delivered in 24–48 hours.",
    link: "Dedicated servers",
    href: "#footer",
  },
  {
    title: "Managed services 24×7",
    image: managed,
    icon: Headphones,
    text: "Monitoring, patching and troubleshooting, so your team can focus on product.",
    link: "Managed services",
    href: "#footer",
  },
  {
    title: "Backup and disaster recovery",
    image: backup,
    icon: ShieldCheck,
    text: "Scheduled backups and a tested recovery plan for fast restores.",
    link: "Backup and DR",
    href: "#footer",
  },
  {
    title: "Cloud GPU for AI",
    icon: Cpu,
    text: "Ready-to-deploy GPU servers for training, inference and rendering.",
    link: "Cloud GPU",
    href: "/ai-gpu-server",
  },
  {
    title: "Micro data center",
    icon: Server,
    text: "Cooling, UPS, fire protection and monitoring in one compact pod.",
    link: "Micro data center",
    href: "#footer",
  },
];

export const COLOCATION = [
  {
    icon: Server,
    title: "Rack space",
    price: "₹18,000",
    unit: "/rack/mo",
    text: "Full racks with power, cooling and network ports.",
    best: "SMBs and single applications",
    feats: ["Up to 6 kW per rack", "2 cross connects", "Remote hands 2 h/mo"],
  },
  {
    icon: Lock,
    title: "Caged rack",
    price: "₹62,000",
    unit: "/cage/mo",
    text: "A locked, private cage with controlled access.",
    best: "BFSI and regulated data",
    popular: true,
    feats: ["Up to 4 racks", "Biometric access", "Remote hands 6 h/mo"],
  },
  {
    icon: DoorOpen,
    title: "Private hall",
    price: "Custom",
    unit: "",
    text: "A dedicated hall or floor with your own access rules.",
    best: "Large enterprises",
    feats: ["From 50 racks", "Own access policy", "Dedicated NOC desk"],
  },
  {
    icon: Building2,
    title: "Dedicated building",
    price: "Custom",
    unit: "",
    text: "A facility built around your power and compliance needs.",
    best: "Hyperscale and government",
    feats: ["Build-to-suit", "Private substations", "Long-term lease"],
  },
];

export const INFRASTRUCTURE = [
  {
    icon: Plug,
    title: "Redundant power",
    text: "Backup power takes over automatically when the grid fails.",
  },
  {
    icon: Snowflake,
    title: "Precision cooling",
    text: "Every rack stays in range, even at peak load.",
  },
  {
    icon: Network,
    title: "Multi-path network",
    text: "Several carriers and routes, no single point of failure.",
  },
  {
    icon: Fingerprint,
    title: "Layered security",
    text: "Controlled entry from gate to rack, watched 24×7.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "24×7 monitoring",
    text: "Engineers track power, cooling and network in real time.",
  },
  {
    icon: Scan,
    title: "Room to scale",
    text: "Add racks or servers in the same site without moving.",
  },
];

export const CERTIFICATIONS = [
  { icon: Award, title: "TIA-942-B", text: "Rated-3 design" },
  { icon: ShieldCheck, title: "ISO/IEC 27001", text: "Information security" },
  { icon: FileCheck, title: "ISO 9001", text: "Quality management" },
  { icon: Settings, title: "ISO/IEC 20000-1", text: "IT service management" },
  { icon: Cloud, title: "ISO/IEC 27017", text: "Cloud security" },
  { icon: Users, title: "ISO/IEC 27018", text: "Cloud privacy" },
];

export const CHECKLIST = [
  {
    icon: Layers,
    title: "Tier rating",
    text: "Tier III design means maintenance without downtime.",
  },
  { icon: Award, title: "Certifications", text: "ISO 27001, ISO 9001 and TIA-942 on request." },
  { icon: MapPin, title: "Location and latency", text: "Three metros put you close to users." },
  { icon: Zap, title: "Power redundancy", text: "UPS and generator backup sized for your racks." },
  { icon: Network, title: "Carriers", text: "Multiple carriers and direct cloud links." },
  { icon: Fingerprint, title: "Physical security", text: "Access control, CCTV and visitor logs." },
  { icon: FileCheck, title: "Uptime SLA", text: "99.99% in writing with service credits." },
  { icon: Headphones, title: "Support and growth", text: "24×7 engineers and space to grow." },
];

export const INDUSTRIES = [
  {
    icon: Building2,
    title: "Banking and finance",
    text: "Compliant hosting for core banking and payments.",
  },
  { icon: HeartPulse, title: "Healthcare", text: "Protected hosting for records and lab systems." },
  {
    icon: ShoppingCart,
    title: "Retail and ecommerce",
    text: "Stay fast on your biggest sale days.",
  },
  { icon: Zap, title: "Energy", text: "Grid monitoring, billing and field data." },
  { icon: Factory, title: "Manufacturing", text: "Always-on ERP and plant data." },
  { icon: Film, title: "Media", text: "High-bandwidth hosting for streaming." },
  { icon: Gamepad2, title: "Gaming", text: "Low-latency servers for players." },
  { icon: Hotel, title: "Hospitality", text: "Booking and guest systems online 24×7." },
  { icon: RadioTower, title: "Telecom", text: "Carrier-grade space and power." },
  { icon: Flag, title: "Government", text: "In-country data for public services." },
  { icon: GraduationCap, title: "Education", text: "LMS and exam portals that scale." },
  { icon: Megaphone, title: "Advertising", text: "Ad servers that stay quick under load." },
];

export const RATINGS = [
  ["Review site A", "4.9"],
  ["Review site B", "4.8"],
  ["Review site C", "4.8"],
  ["Review site D", "4.7"],
  ["Review site E", "4.6"],
];

export const CUSTOMER_REVIEWS = [
  {
    name: "Neel Sharma",
    role: "Business Owner",
    text: `Moving to ${BRAND.name} was effortless. Servers were installed with zero downtime and we've since added disaster recovery with the same team.`,
  },
  {
    name: "Maya Wadhwa",
    role: "Admin Manager",
    text: "They've helped us through more than one crisis nobody saw coming, and they're always reachable.",
  },
  {
    name: "Karthik Venkat",
    role: "IT Admin",
    text: "Quick, clear responses every time. One support call fixed a critical issue in minutes.",
  },
  {
    name: "Tara Bose",
    role: "CTO",
    text: "Two years in. The one time we really needed help, they solved it in under an hour.",
  },
];

export const CLIENT_LOGOS = [
  "Orbitra",
  "Kestrel Labs",
  "Meridian Bank",
  "Solace Health",
  "Quanta Motors",
  "Polaris Freight",
  "Lumen & Co",
  "Vantage Retail",
];
export const PARTNER_LOGOS = ["Stratus Systems", "Corelink", "Bastion Backup", "Panelworks"];

export const EVENTS = [
  {
    date: "Oct 2025 · Connect Expo",
    title: "Launching a compact AI-ready micro data center",
    text: `${BRAND.name} showed an AI-ready pod designed and assembled locally.`,
  },
  {
    date: "Mar 2026 · Infra Summit",
    title: `${BRAND.name} at Infra Summit 2026`,
    text: "Our infrastructure and cloud teams met enterprise buyers.",
  },
  {
    date: "Jul 2025 · Smart Cities Expo",
    title: "Edge pods for public services",
    text: "Demonstrating micro data centers for city operations.",
  },
];

export const FAQS = [
  {
    q: "Which data center is right for my business?",
    a: "Start with where your users are, how much power you need per rack and your compliance needs. We'll recommend a site in a free call.",
  },
  {
    q: `Where are ${BRAND.name} data centers?`,
    a: "Noida, Mumbai and Bengaluru in India, plus sites in the Gulf and the US. (Sample locations.)",
  },
  {
    q: "What tier are your facilities?",
    a: "All India sites are designed to Tier III with N+1 power and cooling.",
  },
  {
    q: "Which certifications do you hold?",
    a: "ISO 27001, ISO 9001, ISO 20000-1, ISO 27017, ISO 27018 and TIA-942-B Rated-3 (sample list).",
  },
  {
    q: "What uptime do you guarantee?",
    a: "99.99% in a written SLA with service credits if we miss it.",
  },
  {
    q: "How much does colocation cost?",
    a: "Single racks start around ₹18,000 a month in this sample pricing. Cages and halls are quoted on power and space.",
  },
  {
    q: "Can I visit before signing?",
    a: "Yes. Book a tour and walk the halls with one of our engineers.",
  },
  {
    q: "How fast can I get started?",
    a: "Standard racks are usually ready within 5 working days of signing.",
  },
  {
    q: "Will my data stay in the country?",
    a: "Yes. India sites keep data in India unless you choose otherwise.",
  },
  {
    q: "Should I choose colocation or cloud?",
    a: "Colocation suits steady, predictable workloads you own; cloud suits bursty demand. Many customers run both.",
  },
  {
    q: "Can you host AI and GPU workloads?",
    a: "Yes. High-density halls support 30 kW+ racks and liquid cooling on request.",
  },
  {
    q: "Do you offer remote hands?",
    a: "Every plan includes remote hands hours, with more available on demand.",
  },
];

export const GUIDES = [
  {
    tag: "Explainer",
    title: "What data center tiers really mean",
    text: "Tier 1 to Tier 4 and what each means for uptime.",
  },
  {
    tag: "Buyer guide",
    title: "Colocation vs cloud: a cost model",
    text: "A simple way to compare three-year costs.",
  },
  {
    tag: "Checklist",
    title: "Planning a zero-downtime migration",
    text: "The steps our engineers follow on every move.",
  },
];
