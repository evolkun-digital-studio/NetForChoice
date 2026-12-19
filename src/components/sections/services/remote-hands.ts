import {
  Wrench,
  Power,
  Cable,
  HardDrive,
  Server,
  Eye,
  Package,
  Send,
  UserCheck,
  Camera,
} from "lucide-react";
import type { ServiceContent } from "./ServicePage";

// TODO: Replace draft copy, example workflows and metadata with approved service information before indexing.
export const page = {
  name: "Remote hands",
  prompt: "Send the site, equipment type and a brief description of the task.",
  title: "Remote Hands Support",
  intro:
    "On-site engineers for your racks when your team cannot travel. Send instructions and receive confirmation when the work is complete.",
  actions: ["Request a Quote", "Talk to a site engineer"],
  icon: Wrench,
  included: [
    {
      icon: Power,
      name: "Power cycling",
      detail: "Restart the specified device after authorisation.",
    },
    {
      icon: Cable,
      name: "Cable work",
      detail: "Trace, connect or label cables against your port list.",
    },
    {
      icon: HardDrive,
      name: "Hardware swaps",
      detail: "Replace an approved component with a supplied spare.",
    },
    {
      icon: Server,
      name: "Equipment racking",
      detail: "Install equipment in the assigned rack position.",
    },
    {
      icon: Eye,
      name: "Visual checks",
      detail: "Inspect status lights, labels and physical connections.",
    },
    {
      icon: Package,
      name: "Device shipping and receiving",
      detail: "Coordinate equipment arrivals and collections.",
    },
  ],
  signature: {
    kind: "flow",
    title: "From request to photo update",
    steps: [
      { icon: Send, name: "Raise a request", detail: "Share the rack and task details." },
      { icon: UserCheck, name: "Engineer assigned", detail: "Confirm site access." },
      { icon: Wrench, name: "Task done", detail: "Check the work against the request." },
      { icon: Camera, name: "Photo update", detail: "Share a photo where permitted." },
    ],
  },
  steps: [
    { name: "Identify equipment", detail: "Supply the site, rack and device label." },
    { name: "Confirm instructions", detail: "Agree on the task and stop conditions." },
    { name: "Coordinate work", detail: "Stay available for questions during the visit." },
    { name: "Verify the result", detail: "Check the device remotely and confirm completion." },
  ],
  why: {
    title: "Know what happened at the rack",
    paragraphs: [
      "We confirm the equipment details before starting and record the physical work for your remote team.",
    ],
    points: ["Device identification", "Authorised task list", "Completion notes"],
  },
  answers: [
    [
      "What details should I send?",
      "Include the site, rack position, device label and exact instructions.",
    ],
    [
      "Can you check a warning light?",
      "Yes. Specify the device and which indicator you want checked.",
    ],
    [
      "Who supplies spare parts?",
      "Confirm the part and arrange delivery or identify the spare stored on site.",
    ],
    [
      "Can I request photographs?",
      "Photos depend on site rules and the permissions for your equipment.",
    ],
    [
      "What if the label does not match?",
      "The engineer pauses the task and asks you to confirm the device.",
    ],
  ],
  related: [
    ["Managed services", "Servers, backups, patches and monitoring handled by one team."],
    ["Data migration", "Move files, databases and servers with a tested plan."],
    ["Server monitoring", "Spot server problems before your users do."],
  ],
  closing: "Request on-site support",
} satisfies ServiceContent;
