import {
  BookOpen,
  Boxes,
  Building2,
  Cloud,
  Cpu,
  Database,
  GraduationCap,
  Handshake,
  HardDrive,
  LifeBuoy,
  Newspaper,
  Rocket,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type MenuItem = { title: string; desc: string; href: string; tag?: string };
export type RailGroup = {
  label: string;
  icon?: LucideIcon;
  items: MenuItem[];
  sub?: { label: string; items: MenuItem[] };
};
export type Promo = {
  tag: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  art: "gpu" | "rack" | "chart" | "book";
};
export type Menu = { label: string; rail: RailGroup[]; promo?: Promo; plainRail?: boolean };

const ORIGINAL_MENUS: Menu[] = [
  {
    label: "Products",
    promo: {
      tag: "Launch offer",
      title: "Get 3 months of GPU credits",
      text: "Start on any NetForChoice Cloud GPU plan this quarter and we add sample credits to your account.",
      cta: "Claim offer",
      href: "/ai-gpu-server#deploy",
      art: "gpu",
    },
    rail: [
      {
        label: "AI and GPU cloud",
        items: [
          {
            title: "Cloud GPU servers",
            desc: "On-demand NVIDIA GPUs billed by the hour.",
            href: "/ai-gpu-server",
            tag: "New",
          },
          {
            title: "GPU clusters",
            desc: "Multi-node training with high-speed fabric.",
            href: "/ai-gpu-server#compute",
          },
          {
            title: "Inference endpoints",
            desc: "Serve models with autoscaling and private networking.",
            href: "/ai-gpu-server",
          },
          {
            title: "Object storage",
            desc: "S3-compatible storage for datasets and checkpoints.",
            href: "/ai-gpu-server",
          },
        ],
        sub: {
          label: "Build and deploy",
          items: [
            {
              title: "Server configurator",
              desc: "Pick an image, a plan and a region in a minute.",
              href: "/ai-gpu-server#deploy",
              tag: "Popular",
            },
            {
              title: "REST API",
              desc: "Automate provisioning from your own tools.",
              href: "/ai-gpu-server",
            },
          ],
        },
      },
      {
        label: "Colocation",
        icon: Building2,
        items: [
          {
            title: "Rack space",
            desc: "Full racks with power, cooling and network ports.",
            href: "/edge-datacenters#colocation-options",
          },
          {
            title: "Caged racks",
            desc: "Private, locked cages with controlled access.",
            href: "/edge-datacenters#colocation-options",
          },
          {
            title: "Private halls",
            desc: "A dedicated floor with your own access rules.",
            href: "/edge-datacenters#colocation-options",
          },
          {
            title: "Build-to-suit",
            desc: "A facility designed around your requirements.",
            href: "/edge-datacenters#colocation-options",
          },
        ],
      },
      {
        label: "Servers",
        icon: Server,
        items: [
          {
            title: "Dedicated servers",
            desc: "Bare-metal Xeon and EPYC with full root access.",
            href: "/edge-datacenters",
          },
          {
            title: "Micro data center",
            desc: "A self-contained pod for branches and edge sites.",
            href: "/edge-datacenters",
          },
          {
            title: "Managed services",
            desc: "Monitoring, patching and 24×7 engineers.",
            href: "/services/managed-services",
          },
        ],
      },
      {
        label: "Storage and backup",
        icon: HardDrive,
        items: [
          {
            title: "Backup and DR",
            desc: "Scheduled backups with a tested recovery plan.",
            href: "/edge-datacenters",
          },
          {
            title: "Secure vault",
            desc: "Encrypted long-term archive for compliance data.",
            href: "/edge-datacenters",
          },
        ],
      },
      {
        label: "Security",
        icon: ShieldCheck,
        items: [
          {
            title: "Managed cyber security",
            desc: "Protect apps, network, cloud and servers.",
            href: "/solutions/cyber-security",
          },
          {
            title: "Managed firewall",
            desc: "Filter unwanted traffic before it reaches workloads.",
            href: "/",
          },
          { title: "DDoS protection", desc: "Always-on detection and mitigation.", href: "/" },
          {
            title: "SOC as a service",
            desc: "Threat monitoring by our security team.",
            href: "/services/soc-as-a-service",
          },
        ],
      },
    ],
  },
  {
    label: "Solutions",
    rail: [
      {
        label: "Launch and scale",
        icon: Rocket,
        items: [
          {
            title: "Move to colocation",
            desc: "Shift from an office server room in weeks.",
            href: "/edge-datacenters",
          },
          {
            title: "Train your first model",
            desc: "GPU capacity without a long contract.",
            href: "/ai-gpu-server",
          },
          { title: "Hybrid cloud", desc: "Keep core data on-prem, burst to cloud.", href: "/" },
          {
            title: "Disaster recovery",
            desc: "A second site with tested failover.",
            href: "/edge-datacenters",
          },
          {
            title: "Data residency",
            desc: "Keep regulated data inside the country.",
            href: "/edge-datacenters",
          },
          {
            title: "Edge deployments",
            desc: "Low-latency compute close to users.",
            href: "/edge-datacenters",
          },
        ],
      },
      {
        label: "By industry",
        icon: Boxes,
        items: [
          {
            title: "Banking and finance",
            desc: "Compliant hosting for core systems.",
            href: "/edge-datacenters",
          },
          {
            title: "Healthcare",
            desc: "Protected hosting for patient records.",
            href: "/edge-datacenters",
          },
          {
            title: "Retail and ecommerce",
            desc: "Stay fast on your biggest sale days.",
            href: "/edge-datacenters",
          },
          {
            title: "Media and gaming",
            desc: "High-bandwidth, low-latency servers.",
            href: "/edge-datacenters",
          },
        ],
      },
      {
        label: "Automate",
        icon: Workflow,
        items: [
          {
            title: "Infrastructure as code",
            desc: "Terraform and API workflows.",
            href: "/ai-gpu-server",
          },
          {
            title: "Monitoring and alerts",
            desc: "One dashboard for every rack and server.",
            href: "/services/server-monitoring",
          },
        ],
      },
      {
        label: "For partners",
        icon: Handshake,
        items: [
          { title: "Reseller program", desc: "White-label colocation and cloud.", href: "/" },
          { title: "Referral program", desc: "Earn on every customer you introduce.", href: "/" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    plainRail: true,
    promo: {
      tag: "Learning hub",
      title: "Find the right infrastructure path",
      text: "Short guides on tiers, colocation and GPU sizing, written for buyers.",
      cta: "Start learning",
      href: "/edge-datacenters#guides",
      art: "book",
    },
    rail: [
      {
        label: "Blog",
        icon: Newspaper,
        items: [
          { title: "Knowledge base", desc: "Help articles for every service.", href: "/" },
          {
            title: "Data center guides",
            desc: "Tiers, power, cooling and compliance explained.",
            href: "/edge-datacenters#guides",
          },
          { title: "Newsroom", desc: "Announcements and press releases.", href: "/#news" },
          {
            title: "Case studies",
            desc: "How customers run on NetForChoice.",
            href: "/#testimonials",
          },
          { title: "System status", desc: "Live uptime and incident updates.", href: "/" },
          {
            title: "API documentation",
            desc: "Reference and examples for every endpoint.",
            href: "/ai-gpu-server",
          },
        ],
      },
      { label: "About", icon: Building2, items: [] },
      { label: "Careers", icon: GraduationCap, items: [] },
      { label: "Support", icon: LifeBuoy, items: [] },
      { label: "Docs", icon: BookOpen, items: [] },
    ],
  },
];

// One ordered source for desktop links and the mobile drawer.
export const NAV_LINKS = [
  { label: "Edge DataCenters", href: "/edge-datacenters" },
  { label: "AI GPU Server", href: "/ai-gpu-server" },
  { label: "Dedicated Server", href: "/ai-gpu-server#plans" },
  { label: "Colocation", href: "/edge-datacenters#colocation-options" },
] as const;

export const MENUS: Menu[] = [
  {
    label: "Enterprise Services",
    rail: [
      ...ORIGINAL_MENUS[1]!.rail,
      ...ORIGINAL_MENUS[0]!.rail.filter((group) =>
        ["Storage and backup", "Security"].includes(group.label),
      ),
    ],
  },
  { ...ORIGINAL_MENUS[2]!, label: "Company" },
];

export const RESOURCE_RAIL_DESC: Record<string, string> = {
  Blog: "Expert tips, product updates and customer stories.",
  About: "Meet the people and platform behind your uptime.",
  Careers: "Explore open roles across our sites.",
  Support: "Talk to an engineer, any hour.",
  Docs: "Guides and references for every product.",
};

export const QUICK_ICONS = { Cloud, Cpu, Database };
