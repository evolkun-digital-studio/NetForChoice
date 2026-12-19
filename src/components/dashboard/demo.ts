// Fictional presentation data. Only the session marker is persisted.
export const account = {
  name: "Rahul",
  company: "Example Retail Pvt Ltd",
  email: "demo@example.com",
  password: "demo1234",
};
const flag = "nfc.customer.demo";
export const session = {
  active: () => sessionStorage.getItem(flag) === "active",
  start: () => sessionStorage.setItem(flag, "active"),
  end: () => sessionStorage.removeItem(flag),
};

export function money(value: number) {
  return "₹" + value.toLocaleString("en-IN");
}
export function formatDate(value: Date, year = true) {
  return value.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    ...(year ? { year: "numeric" } : {}),
  });
}

export const gstRate = 0.18;
export function sampleData(today = new Date()) {
  function date(offset: number) {
    return new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset, 12);
  }
  const plans = [
    {
      id: "dedicated",
      name: "Dedicated Server",
      location: "Noida",
      status: "Active",
      price: 12000,
      renewal: date(20),
    },
    {
      id: "cloud",
      name: "Cloud Hosting",
      location: "Mumbai",
      status: "Active",
      price: 4500,
      renewal: date(12),
    },
    {
      id: "backup",
      name: "Email Backup",
      location: "25 mailboxes",
      status: "Expiring soon",
      price: 2500,
      renewal: date(4),
    },
    {
      id: "gpu",
      name: "Cloud GPU Server",
      location: "Bengaluru",
      status: "Suspended",
      price: 35000,
      renewal: date(-7),
    },
  ] as const;
  type Plan = (typeof plans)[number];
  type Status = "Paid" | "Due" | "Failed" | "Overdue";
  function invoice(plan: Plan, issued: number, due: number, status: Status) {
    const amount = plan.price,
      gst = Math.round(amount * gstRate);
    return { plan, date: date(issued), due: date(due), amount, gst, total: amount + gst, status };
  }
  const [dedicated, cloud, backup, gpu] = plans;
  const invoices = [
    invoice(backup, -1, 4, "Due"),
    invoice(cloud, -3, 12, "Failed"),
    invoice(dedicated, -10, -5, "Paid"),
    invoice(gpu, -14, -7, "Overdue"),
    invoice(backup, -31, -26, "Paid"),
    invoice(cloud, -33, -18, "Paid"),
    invoice(dedicated, -40, -35, "Paid"),
    invoice(gpu, -44, -37, "Paid"),
    invoice(backup, -61, -56, "Paid"),
    invoice(cloud, -63, -48, "Paid"),
    invoice(dedicated, -70, -65, "Paid"),
    invoice(gpu, -74, -67, "Paid"),
  ].map((item, i) => ({ ...item, id: "INV-" + (1042 - i) }));
  const payments = invoices
    .filter((i) => i.status === "Paid" || i.status === "Failed")
    .map((i) => ({
      invoice: i.id,
      reference: "DEMO-" + i.id.slice(4),
      date: i.date,
      method: "Visa ending 4242",
      amount: i.total,
      status: i.status === "Paid" ? "Successful" : "Failed",
    }));
  const tickets = [
    { id: "T-108", subject: "Check the latest mailbox backup", status: "Open" },
    { id: "T-107", subject: "Help with a cloud hosting renewal", status: "Open" },
    { id: "T-106", subject: "Update server access list", status: "Resolved" },
    { id: "T-105", subject: "Confirm storage allocation", status: "Resolved" },
  ];
  return { plans, invoices, payments, tickets, today };
}
export type DemoData = ReturnType<typeof sampleData>;
export function summary({ plans, invoices, tickets, today }: DemoData) {
  const unpaid = invoices.filter((i) => i.status !== "Paid");
  const next = unpaid
    .filter((i) => formatDate(i.due) === formatDate(today) || i.due > today)
    .sort((a, b) => +a.due - +b.due)[0];
  return {
    active: plans.filter((p) => p.status === "Active").length,
    open: tickets.filter((t) => t.status === "Open").length,
    amountDue: unpaid.reduce((sum, i) => sum + i.total, 0),
    paidThisYear: invoices
      .filter((i) => i.status === "Paid" && i.date.getFullYear() === today.getFullYear())
      .reduce((sum, i) => sum + i.total, 0),
    next,
    overdue: unpaid.find((i) => i.status === "Overdue"),
    renewals: plans.filter((p) => p.status !== "Suspended").sort((a, b) => +a.renewal - +b.renewal),
  };
}
