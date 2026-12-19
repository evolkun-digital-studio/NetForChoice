import { Activity, Timer, Cpu, HardDrive, MonitorCheck, Bell, FileText } from "lucide-react";
import type { ServiceContent } from "./ServicePage";

// TODO: Replace draft copy, example workflows and metadata with approved service information before indexing.
export const page = {
  name: "Server monitoring",
  prompt: "Share your server list and the services that matter most to your users.",
  title: "Server Monitoring Services",
  intro:
    "Spot server problems before your users do. Follow changes in server health and route alerts to the right person.",
  actions: ["Request a Quote", "Talk to a monitoring specialist"],
  icon: Activity,
  included: [
    {
      icon: Timer,
      name: "Uptime checks",
      detail: "Check whether a server responds from the agreed location.",
    },
    { icon: Cpu, name: "CPU and memory", detail: "Track resource use as workloads change." },
    {
      icon: HardDrive,
      name: "Disk health",
      detail: "Watch free space and signs of drive trouble.",
    },
    {
      icon: MonitorCheck,
      name: "Service checks",
      detail: "Check that important applications respond.",
    },
    {
      icon: Bell,
      name: "Alerts",
      detail: "Send warnings to the people responsible for each service.",
    },
    { icon: FileText, name: "Reports", detail: "Review recurring problems and usage patterns." },
  ],
  signature: {
    kind: "monitor",
    title: "Server health at a glance",
    rows: [
      ["Web server", "Healthy", "CPU usage"],
      ["Database server", "Needs attention", "Disk usage"],
      ["File server", "Healthy", "Memory usage"],
    ],
  },
  steps: [
    { name: "Choose servers", detail: "Identify the machines and services to watch." },
    { name: "Set thresholds", detail: "Decide what counts as unusual activity." },
    { name: "Test alerts", detail: "Confirm that a test message reaches the right person." },
    { name: "Refine checks", detail: "Use past alerts to tune the settings." },
  ],
  why: {
    title: "Give alerts a clear owner",
    paragraphs: [
      "We match each check to a service and a contact so your team knows where to start when an alert arrives.",
    ],
    points: ["Checks by workload", "Escalation contacts", "Review of recurring alerts"],
  },
  answers: [
    [
      "What can you monitor?",
      "Choose server availability, resource use or specific application checks.",
    ],
    [
      "Can we change a threshold?",
      "Yes. Set limits that reflect the normal workload on each server.",
    ],
    ["Who receives alerts?", "You choose contacts for each system and a backup contact."],
    [
      "Can alerts pause during maintenance?",
      "Share the maintenance window so planned work can be accounted for.",
    ],
    [
      "Does monitoring include repairs?",
      "Agree on response tasks separately so both teams know who makes changes.",
    ],
  ],
  related: [
    ["Network operations", "Keep every link, router and switch under watch."],
    ["Managed services", "Servers, backups, patches and monitoring handled by one team."],
    [
      "SOC as a service",
      "A security operations team watching your systems, without building one in house.",
    ],
  ],
  closing: "Choose the checks your servers need",
} satisfies ServiceContent;
