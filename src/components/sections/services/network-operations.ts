import { Network, Wrench, Activity, Settings, PhoneCall, FileText } from "lucide-react";
import type { ServiceContent } from "./ServicePage";

// TODO: Replace draft copy, example workflows and metadata with approved service information before indexing.
export const page = {
  name: "Network operations",
  prompt: "Tell us which sites and providers you need to monitor.",
  title: "Network Operations Center Services",
  intro:
    "Keep every link, router and switch under watch. Track faults across sites and coordinate the response with your providers.",
  actions: ["Request a Quote", "Talk to a network engineer"],
  icon: Network,
  included: [
    {
      icon: Network,
      name: "Network monitoring",
      detail: "Watch the connections between sites and devices.",
    },
    {
      icon: Wrench,
      name: "Fault management",
      detail: "Identify the affected link and follow the repair through.",
    },
    {
      icon: Activity,
      name: "Performance tracking",
      detail: "Review delays and changes in traffic.",
    },
    {
      icon: Settings,
      name: "Configuration management",
      detail: "Keep a record of approved network changes.",
    },
    {
      icon: PhoneCall,
      name: "Escalation",
      detail: "Contact the right carrier or engineer when a fault needs attention.",
    },
    { icon: FileText, name: "Reporting", detail: "Review outages and recurring network issues." },
  ],
  signature: {
    kind: "map",
    title: "When a link fails",
    sites: ["Branch office", "Data center", "Backup site"],
    labels: ["Flagged link", "Traffic rerouted via the backup site"],
  },
  steps: [
    { name: "Map the network", detail: "Identify critical devices and their connections." },
    { name: "Set up checks", detail: "Choose which links and interfaces to monitor." },
    { name: "Plan escalation", detail: "Match each site to a contact and provider." },
    {
      name: "Review performance",
      detail: "Use incident records to decide where to improve resilience.",
    },
  ],
  why: {
    title: "Follow a fault across sites",
    paragraphs: [
      "We connect device alerts to the sites they affect so your support team can explain the impact and track the repair.",
    ],
    points: ["Site and device inventory", "Provider contact list", "Fault history"],
  },
  answers: [
    [
      "What does a NOC do?",
      "A network operations center monitors connectivity and coordinates fault resolution.",
    ],
    [
      "Can you watch multiple offices?",
      "Yes. List each site and its links when setting up monitoring.",
    ],
    [
      "Who contacts the carrier?",
      "Agree on a contact for each provider and confirm the permissions they need.",
    ],
    [
      "Does every site have a backup route?",
      "A backup route depends on the links and equipment already in place.",
    ],
    [
      "How are changes tracked?",
      "Record the device, approved change and checks performed afterwards.",
    ],
  ],
  related: [
    ["Server monitoring", "Spot server problems before your users do."],
    [
      "SOC as a service",
      "A security operations team watching your systems, without building one in house.",
    ],
    ["Managed services", "Servers, backups, patches and monitoring handled by one team."],
  ],
  closing: "Map your network coverage",
} satisfies ServiceContent;
