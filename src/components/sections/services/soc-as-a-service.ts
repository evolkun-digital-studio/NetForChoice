import { Radar, ScrollText, ListFilter, ShieldCheck, Search, FileText } from "lucide-react";
import type { ServiceContent } from "./ServicePage";

// TODO: Replace draft copy, example workflows and metadata with approved service information before indexing.
export const page = {
  name: "SOC as a service",
  prompt: "Share your current logging tools and who handles security alerts.",
  title: "SOC as a Service",
  intro:
    "A security operations team watching your systems, without building one in house. See how alerts are checked, escalated and documented.",
  actions: ["Request a Quote", "Talk to a SOC analyst"],
  icon: Radar,
  included: [
    {
      icon: ScrollText,
      name: "Log monitoring",
      detail: "Review security events from connected systems.",
    },
    { icon: Radar, name: "Threat detection", detail: "Look for patterns that need investigation." },
    {
      icon: ListFilter,
      name: "Alert triage",
      detail: "Group related alerts and assess their urgency.",
    },
    {
      icon: ShieldCheck,
      name: "Incident response",
      detail: "Coordinate approved actions with system owners.",
    },
    {
      icon: Search,
      name: "Root cause analysis",
      detail: "Trace the sequence of events behind an incident.",
    },
    { icon: FileText, name: "Reporting", detail: "Summarise incidents and follow-up actions." },
  ],
  signature: {
    kind: "flow",
    title: "How an alert is handled",
    steps: [
      { icon: Radar, name: "Detect", detail: "Spot an unusual event." },
      { icon: ListFilter, name: "Triage", detail: "Check its urgency." },
      { icon: Search, name: "Investigate", detail: "Review related logs." },
      { icon: ShieldCheck, name: "Contain", detail: "Follow the response plan." },
      { icon: FileText, name: "Report", detail: "Record what happened." },
    ],
  },
  steps: [
    { name: "Choose sources", detail: "Identify systems that generate useful security events." },
    { name: "Connect logs", detail: "Verify that events arrive with the right context." },
    { name: "Agree on actions", detail: "Define who can authorise a response." },
    { name: "Review incidents", detail: "Update rules as new patterns emerge." },
  ],
  why: {
    title: "Keep incident decisions visible",
    paragraphs: [
      "We document the evidence behind an alert and share the actions taken so your team can follow up.",
    ],
    points: ["Agreed alert priorities", "Clear escalation path", "Incident summaries"],
  },
  answers: [
    [
      "What does SOC mean?",
      "A security operations center reviews security events and coordinates responses to incidents.",
    ],
    [
      "Which logs should we start with?",
      "Start with sign-in activity and events from your most important systems.",
    ],
    [
      "Who decides how to respond?",
      "Your response plan names approvers and lists actions the team can take.",
    ],
    [
      "Can we use our current tools?",
      "Share your tools during planning so we can check how they export events.",
    ],
    [
      "How do we reduce repeated alerts?",
      "Review recurring events with the team and adjust detection rules where appropriate.",
    ],
  ],
  related: [
    ["Managed cyber security", "Protect apps, network, cloud and servers."],
    ["Security audits", "Find the gaps in your systems and get a clear list of fixes."],
    ["Network operations", "Keep every link, router and switch under watch."],
  ],
  closing: "Discuss your security operations",
} satisfies ServiceContent;
