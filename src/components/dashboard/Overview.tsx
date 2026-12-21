"use client";

import {
  CalendarDays,
  Layers,
  IndianRupee,
  Headphones,
  ArrowRight,
  CircleAlert,
  Server,
  Cloud,
  Mail,
  Cpu,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconTile } from "@/components/sections/shared";
import { account, formatDate, summary, money, type DemoData } from "./demo";
import type { ReactNode } from "react";

const planIcons = { dedicated: Server, cloud: Cloud, backup: Mail, gpu: Cpu };
type Props = { data: DemoData; unavailable: (name: string) => void };
function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
}) {
  return (
    <div className="min-w-0 rounded-2xl border bg-white p-4 shadow-soft sm:p-5">
      <dt className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
        <Icon aria-hidden className="size-4 shrink-0 text-iris" />
        {label}
      </dt>
      <dd className="heading mt-3 tabular-nums">
        <span className="text-lg tracking-tight sm:text-[length:var(--fs-h)]">{value}</span>
      </dd>
    </div>
  );
}
function Status({ label }: { label: string }) {
  const attention = ["Suspended", "Overdue", "Failed"].includes(label);
  const ok = ["Active", "Paid"].includes(label);
  return (
    <span
      className={
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1 text-xs " +
        (ok || attention ? "bg-mist text-ink" : "bg-iris-soft text-iris-deep")
      }
    >
      <span
        aria-hidden
        className={
          "size-1.5 rounded-full " + (ok ? "bg-mint" : attention ? "bg-destructive" : "bg-iris")
        }
      />
      {label}
    </span>
  );
}
function Panel({
  title,
  onView,
  children,
}: {
  title: string;
  onView?: () => void;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border bg-white shadow-soft">
      <div className="flex min-h-14 items-center justify-between gap-2 border-b px-4 sm:px-5">
        <h2 className="flex">
          <span className="text-base font-medium tracking-normal">{title}</span>
        </h2>
        {onView && (
          <button
            onClick={onView}
            aria-label={"View all " + title.toLowerCase()}
            className="flex min-h-10 items-center gap-1 text-xs font-medium text-iris hover:underline"
          >
            View all
            <ArrowRight className="size-3.5" aria-hidden />
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function RecentInvoices({ data, unavailable }: Props) {
  const invoices = data.invoices.slice(0, 3);
  return (
    <Panel title="Recent invoices" onView={() => unavailable("Billing and payments")}>
      {!invoices.length ? (
        <p className="p-5 text-muted-foreground">No invoices yet.</p>
      ) : (
        <>
          <table className="hidden w-full text-left text-sm md:table">
            <thead className="text-xs text-muted-foreground">
              <tr>
                {["Invoice", "Date", "Plan", "Total incl. GST", "Status"].map((h) => (
                  <th key={h} scope="col" className="px-5 py-3 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoices.map((i) => (
                <tr key={i.id} className="border-t transition-colors hover:bg-mist">
                  <th scope="row" className="px-5 py-3 text-left font-medium">
                    <span className="flex items-center gap-2">
                      <FileText className="size-4 text-muted-foreground" aria-hidden />
                      {i.id}
                    </span>
                  </th>
                  <td className="px-5 py-3 text-muted-foreground">{formatDate(i.date)}</td>
                  <td className="px-5 py-3">{i.plan.name}</td>
                  <td className="px-5 py-3 tabular-nums">{money(i.total)}</td>
                  <td className="px-5 py-3">
                    <Status label={i.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="divide-y md:hidden">
            {invoices.map((i) => (
              <li key={i.id} className="space-y-2 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{i.id}</span>
                  <Status label={i.status} />
                </div>
                <div className="flex justify-between">
                  <span>{i.plan.name}</span>
                  <span>{money(i.total)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{formatDate(i.date)}</span>
                  <span>Includes GST</span>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Panel>
  );
}
export function Overview({ data, unavailable }: Props) {
  const stats = summary(data);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1>Welcome back, {account.name.split(" ")[0]}</h1>
        <p className="text-xs text-muted-foreground sm:text-sm">{formatDate(data.today)}</p>
      </div>
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        <Metric icon={Layers} label="Active plans" value={stats.active} />
        <Metric
          icon={CalendarDays}
          label="Next payment"
          value={stats.next ? formatDate(stats.next.due, false) : "None"}
        />
        <Metric icon={IndianRupee} label="Amount due" value={money(stats.amountDue)} />
        <Metric icon={Headphones} label="Open tickets" value={stats.open} />
      </dl>
      {stats.overdue && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-iris/15 bg-iris-soft p-4 sm:gap-4 sm:px-5">
          <CircleAlert
            className="size-5 shrink-0 self-start text-iris sm:self-center"
            aria-hidden
          />
          <div className="min-w-0 flex-1 text-iris-deep">
            <p className="font-medium">Invoice {stats.overdue.id} is overdue</p>
            <p className="mt-1 text-xs leading-relaxed sm:text-sm">
              {money(stats.overdue.total)} for {stats.overdue.plan.name} was due on{" "}
              {formatDate(stats.overdue.due)}.
            </p>
          </div>
          <Button
            variant="iris"
            onClick={() => unavailable("Pay now")}
            className="w-full sm:w-auto"
          >
            Pay now
            <ArrowRight />
          </Button>
        </div>
      )}
      <div className="grid gap-5 md:grid-cols-[1.3fr_1fr] xl:grid-cols-[1.6fr_1fr]">
        <Panel title="My plans" onView={() => unavailable("My plans")}>
          <ul className="divide-y">
            {data.plans.map((p) => (
              <li key={p.id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
                <IconTile icon={planIcons[p.id]} className="size-9 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{p.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{p.location}</p>
                </div>
                <Status label={p.status} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Upcoming renewals">
          {stats.renewals.length ? (
            <ul className="divide-y">
              {stats.renewals.map((p) => (
                <li key={p.id} className="flex items-center gap-3 px-4 py-4 sm:px-5">
                  <time
                    className="flex w-11 shrink-0 flex-col items-center rounded-xl border py-1"
                    dateTime={p.renewal.toLocaleDateString("sv-SE")}
                  >
                    <span className="text-xs font-medium text-iris">
                      {p.renewal.toLocaleDateString("en-GB", { month: "short" })}
                    </span>
                    <span className="text-base font-medium">{p.renewal.getDate()}</span>
                  </time>
                  <p className="min-w-0 flex-1">{p.name}</p>
                  <p className="font-medium tabular-nums">{money(p.price)}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-5 text-muted-foreground">No upcoming renewals.</p>
          )}
          <p className="border-t px-5 py-3 text-xs text-muted-foreground">
            Monthly prices before GST.
          </p>
        </Panel>
      </div>
      <RecentInvoices data={data} unavailable={unavailable} />
    </>
  );
}
