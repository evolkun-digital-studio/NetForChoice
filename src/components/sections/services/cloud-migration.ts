import {
  Cloud,
  ListChecks,
  CalendarDays,
  Network,
  FlaskConical,
  CloudUpload,
  MonitorCheck,
  Server,
} from "lucide-react";
import type { ServiceContent } from "./ServicePage";

// TODO: Replace draft copy, example workflows and metadata with approved service information before indexing.
export const page = {
  name: "Cloud migration",
  prompt: "Tell us which applications you’re considering for the first move.",
  title: "Cloud Migration Services for Indian Businesses",
  intro:
    "Move apps and data with a tested pilot. Check dependencies and plan the switch before moving production workloads.",
  actions: ["Request Migration Pricing", "Talk to a Cloud Expert"],
  icon: Cloud,
  included: [
    {
      icon: ListChecks,
      name: "Requirement analysis",
      detail: "List applications, owners and business needs.",
    },
    {
      icon: CalendarDays,
      name: "Pre-migration planning",
      detail: "Agree on the move order and maintenance window.",
    },
    {
      icon: Network,
      name: "Architecture review",
      detail: "Map connections, storage and access requirements.",
    },
    {
      icon: FlaskConical,
      name: "Pilot project",
      detail: "Test a representative workload in the cloud.",
    },
    {
      icon: CloudUpload,
      name: "Final migration",
      detail: "Transfer the agreed workloads and redirect users.",
    },
    {
      icon: MonitorCheck,
      name: "Post-migration setup",
      detail: "Check monitoring, backups and application access.",
    },
  ],
  signature: {
    kind: "flow",
    title: "Test the move before switching",
    steps: [
      { icon: Server, name: "Local servers", detail: "Map workloads and connections." },
      { icon: FlaskConical, name: "Pilot", detail: "Test access and application behaviour." },
      { icon: Cloud, name: "Cloud", detail: "Move the remaining workloads in stages." },
    ],
  },
  steps: [
    { name: "Assess", detail: "Review the current setup and dependencies." },
    { name: "Prepare", detail: "Configure the destination and recovery plan." },
    { name: "Run a pilot", detail: "Compare the test workload with the original." },
    { name: "Switch over", detail: "Move production traffic and confirm access." },
  ],
  why: {
    title: "Give application owners a say",
    paragraphs: [
      "We agree on pilot checks with the people who use each application and review the results before switching over.",
    ],
    points: ["Dependency map", "Pilot acceptance criteria", "Rollback plan"],
  },
  answers: [
    [
      "Which workload should we move first?",
      "Choose a lower-risk application that reflects the dependencies of the larger move.",
    ],
    [
      "Can some systems stay on site?",
      "Yes. Plan how the local systems will connect to the cloud environment.",
    ],
    [
      "What does a pilot check?",
      "Test access, data integrity and the tasks users perform every day.",
    ],
    [
      "Will the move require downtime?",
      "That depends on the workload. Agree on a maintenance window during planning.",
    ],
    [
      "How do we decide to switch back?",
      "Set rollback conditions and name the decision maker before the move.",
    ],
  ],
  related: [
    ["Data migration", "Move files, databases and servers with a tested plan."],
    ["Managed services", "Servers, backups, patches and monitoring handled by one team."],
    ["Server monitoring", "Spot server problems before your users do."],
  ],
  closing: "Plan your cloud pilot",
} satisfies ServiceContent;
