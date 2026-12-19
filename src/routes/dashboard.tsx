import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Overview } from "@/components/dashboard/Overview";
import { sampleData, session, type DemoData } from "@/components/dashboard/demo";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Overview | NetForChoice customer portal" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState<DemoData | null>(null);
  const [notice, setNotice] = useState("");
  const [action, setAction] = useState("");
  useEffect(() => {
    function check() {
      try {
        if (session.active()) {
          setData(sampleData());
          return;
        }
      } catch {
        /* Login explains blocked session storage. */
      }
      setData(null);
      void navigate({ to: "/login", replace: true });
    }
    check();
    window.addEventListener("pageshow", check);
    return () => window.removeEventListener("pageshow", check);
  }, [navigate]);
  function logout() {
    session.end();
    setData(null);
    void navigate({ to: "/login", replace: true });
  }
  if (!data)
    return (
      <main className="grid min-h-dvh place-items-center">
        <p role="status" className="flex items-center gap-2 text-sm">
          <LoaderCircle className="size-4 motion-safe:animate-spin" />
          Opening customer portal…
        </p>
      </main>
    );
  return (
    <DashboardShell
      logout={logout}
      unavailable={setAction}
      reset={() => {
        setData(sampleData());
        setNotice("Demo reset. The original sample data has been restored.");
      }}
    >
      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border bg-white px-4 py-2"
        >
          {notice}
          <Button variant="ghost" size="sm" onClick={() => setNotice("")}>
            Dismiss
          </Button>
        </div>
      )}
      <Overview data={data} unavailable={setAction} />
      <Dialog
        open={!!action}
        onOpenChange={(open) => {
          if (!open) setAction("");
        }}
      >
        <DialogContent className="w-11/12 rounded-2xl">
          <DialogTitle>{action}</DialogTitle>
          <DialogDescription>
            Not available in this demo.{" "}
            {action === "Pay now"
              ? "No payment will be taken."
              : "You can explore the account overview."}
          </DialogDescription>
          <Button variant="ink" onClick={() => setAction("")}>
            Back to overview
          </Button>
        </DialogContent>
      </Dialog>
    </DashboardShell>
  );
}
