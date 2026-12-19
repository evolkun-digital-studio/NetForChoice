import { Database, FolderOpen, Server, GitBranch, ListChecks, Undo2 } from "lucide-react";
import type { ServiceContent } from "./ServicePage";

// TODO: Replace draft copy, example workflows and metadata with approved service information before indexing.
export const page = {
  name: "Data migration",
  prompt: "Describe the source, destination and preferred migration window.",
  title: "Data Migration Services",
  intro:
    "Move files, databases and servers with a tested plan. Check the destination before switching users over.",
  actions: ["Request a Quote", "Talk to a migration expert"],
  icon: Database,
  included: [
    {
      icon: Database,
      name: "Database migration",
      detail: "Move records and check that applications can read them.",
    },
    {
      icon: FolderOpen,
      name: "File and storage moves",
      detail: "Copy folders and review access permissions.",
    },
    {
      icon: Server,
      name: "Server to server",
      detail: "Transfer workloads between server environments.",
    },
    {
      icon: GitBranch,
      name: "Data mapping",
      detail: "Match source fields to their new locations.",
    },
    {
      icon: ListChecks,
      name: "Validation",
      detail: "Compare records and test key files after transfer.",
    },
    {
      icon: Undo2,
      name: "Rollback planning",
      detail: "Define when and how to return to the source.",
    },
  ],
  signature: {
    kind: "flow",
    title: "From source to destination",
    steps: [
      { icon: Database, name: "Source", detail: "Select files and records." },
      {
        icon: ListChecks,
        name: "Validation checkpoint",
        detail: "Compare the copy with the source.",
      },
      { icon: Server, name: "Destination", detail: "Release the verified data to users." },
    ],
  },
  steps: [
    { name: "Inventory", detail: "List data, owners and dependencies." },
    { name: "Test a copy", detail: "Move a small selection and review the results." },
    { name: "Transfer", detail: "Run the agreed move and record any exceptions." },
    { name: "Sign off", detail: "Ask data owners to check access and confirm the result." },
  ],
  why: {
    title: "Know what moved",
    paragraphs: [
      "We keep a record of what was copied and flag missing or changed items for review before handover.",
    ],
    points: ["Source and destination mapping", "Documented checks", "Recovery plan"],
  },
  answers: [
    [
      "Can we move only selected folders?",
      "Yes. Identify the folders and their owners during planning.",
    ],
    [
      "What about file permissions?",
      "We map the existing permissions and test access at the destination.",
    ],
    [
      "Will users need to stop working?",
      "Some moves require a pause in writes. We agree on that window before transfer.",
    ],
    [
      "How do we verify the move?",
      "Compare records, open representative files and run application checks.",
    ],
    [
      "What happens if a check fails?",
      "Pause the switch, review the differences and use the rollback plan if needed.",
    ],
  ],
  related: [
    ["Cloud migration", "Move apps and data with a tested pilot."],
    ["Managed services", "Servers, backups, patches and monitoring handled by one team."],
    ["Remote hands", "On-site engineers for your racks when your team cannot travel."],
  ],
  closing: "Plan your data move",
} satisfies ServiceContent;
