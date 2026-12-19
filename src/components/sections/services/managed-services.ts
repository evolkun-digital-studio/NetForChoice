import {
  Settings,
  Server,
  RefreshCw,
  HardDrive,
  Activity,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import type { ServiceContent } from "./ServicePage";

// TODO: Replace draft copy, example workflows and metadata with approved service information before indexing.
export const page = {
  name: "Managed services",
  prompt: "Tell us which systems you run and where your team needs help.",
  title: "Managed IT Services for Growing Businesses",
  intro:
    "Servers, backups, patches and monitoring handled by one team. Keep control of approvals while we handle routine maintenance.",
  actions: ["Request a Quote", "Talk to an IT specialist"],
  icon: Settings,
  included: [
    {
      icon: Server,
      name: "Server management",
      detail: "Review server settings and keep an inventory of changes.",
    },
    {
      icon: RefreshCw,
      name: "Patch updates",
      detail: "Schedule updates around your maintenance windows.",
    },
    {
      icon: HardDrive,
      name: "Backup management",
      detail: "Check backup jobs and flag missed copies.",
    },
    { icon: Activity, name: "Monitoring", detail: "Track server health and investigate alerts." },
    {
      icon: ShieldCheck,
      name: "Security hardening",
      detail: "Review permissions and remove unused services.",
    },
    {
      icon: Headphones,
      name: "Technical support",
      detail: "Send technical questions to the team managing your servers.",
    },
  ],
  signature: {
    kind: "split",
    title: "Who handles what",
    rows: [
      ["Your team", "Set business priorities", "Approve changes", "Choose maintenance windows"],
      ["NetForChoice", "Check system health", "Apply approved updates", "Document completed work"],
    ],
  },
  steps: [
    { name: "Define the scope", detail: "List the systems and tasks you want us to manage." },
    { name: "Agree on access", detail: "Choose who can approve changes and how we connect." },
    { name: "Start maintenance", detail: "Set up checks and schedule the first updates." },
    { name: "Review the work", detail: "Go through changes and decide what needs attention next." },
  ],
  why: {
    title: "Keep ownership clear",
    paragraphs: [
      "Your team decides what can change. We record the work so everyone can see what was done and what is still open.",
    ],
    points: ["Named approval contacts", "Agreed maintenance schedule", "Record of changes"],
  },
  answers: [
    [
      "Can we keep our own IT team?",
      "Yes. Choose the tasks to hand over and keep the rest with your team.",
    ],
    ["Who approves updates?", "You name an approver and agree which routine changes can go ahead."],
    [
      "Can we start with one server?",
      "Yes. Start with a small scope and review it before adding more systems.",
    ],
    [
      "How are backup issues handled?",
      "We check the failed job and share the cause and next steps.",
    ],
    ["What should we prepare?", "Bring a server list, maintenance windows and support contacts."],
  ],
  related: [
    ["Server monitoring", "Spot server problems before your users do."],
    ["Network operations", "Keep every link, router and switch under watch."],
    ["Remote hands", "On-site engineers for your racks when your team cannot travel."],
  ],
  closing: "Discuss your IT setup",
} satisfies ServiceContent;
