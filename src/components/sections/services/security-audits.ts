import {
  ClipboardCheck,
  Server,
  Network,
  Users,
  Settings,
  RefreshCw,
  FileText,
} from "lucide-react";
import type { ServiceContent } from "./ServicePage";

// TODO: Replace draft copy, example workflows and metadata with approved service information before indexing.
export const page = {
  name: "Security audits",
  prompt: "Tell us which systems you want reviewed and what you need the report to cover.",
  title: "Security Audit Services",
  intro:
    "Find the gaps in your systems and get a clear list of fixes. Review each finding with the people responsible for resolving it.",
  actions: ["Request a Quote", "Talk to a security expert"],
  icon: ClipboardCheck,
  included: [
    {
      icon: Server,
      name: "Server audit",
      detail: "Review the services and settings on each server in scope.",
    },
    { icon: Network, name: "Network review", detail: "Check network boundaries and access rules." },
    { icon: Users, name: "Access review", detail: "Match account permissions to current roles." },
    {
      icon: Settings,
      name: "Configuration check",
      detail: "Compare settings with your approved baseline.",
    },
    {
      icon: RefreshCw,
      name: "Patch review",
      detail: "Identify missing updates and their dependencies.",
    },
    {
      icon: FileText,
      name: "Fix report",
      detail: "List the evidence, priority and suggested fix for each gap.",
    },
  ],
  signature: {
    kind: "audit",
    title: "How findings are prioritised",
    rows: [
      ["High", "Access review", "Remove unnecessary administrator access."],
      ["Medium", "Patch review", "Schedule an outstanding update."],
      ["Low", "Documentation", "Update the list of system owners."],
    ],
  },
  steps: [
    { name: "Set boundaries", detail: "Agree on systems, permissions and review dates." },
    { name: "Collect evidence", detail: "Review approved records and settings." },
    { name: "Prioritise gaps", detail: "Assess the impact of each finding." },
    { name: "Plan fixes", detail: "Assign owners and agree how to verify changes." },
  ],
  why: {
    title: "Turn findings into tasks",
    paragraphs: [
      "We explain why each finding matters and what the owner can check after making a change.",
    ],
    points: ["Agreed audit scope", "Evidence for each finding", "Clear remediation steps"],
  },
  answers: [
    [
      "What is included in the scope?",
      "Choose the servers, network settings and account groups to review.",
    ],
    [
      "Do we need to share passwords?",
      "No. Arrange approved access or provide the requested records securely.",
    ],
    ["How are findings ranked?", "We consider potential impact and how exposed the system is."],
    [
      "Will you change our settings?",
      "The audit identifies gaps. Changes require separate approval.",
    ],
    [
      "Can we request a follow-up?",
      "Yes. Identify the fixes you want checked again when planning the review.",
    ],
  ],
  related: [
    ["Managed cyber security", "Protect apps, network, cloud and servers."],
    [
      "SOC as a service",
      "A security operations team watching your systems, without building one in house.",
    ],
    ["Server monitoring", "Spot server problems before your users do."],
  ],
  closing: "Set the scope of your audit",
} satisfies ServiceContent;
