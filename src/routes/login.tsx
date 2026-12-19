import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/sections/Header";
import { account, session } from "@/components/dashboard/demo";
import { PortalArt } from "@/components/dashboard/PortalArt";
import { DemoLabel } from "@/components/dashboard/DemoLabel";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [{ title: "Customer login | NetForChoice" }, { name: "robots", content: "noindex" }],
  }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const email = useRef<HTMLInputElement>(null),
    password = useRef<HTMLInputElement>(null);
  const [visible, show] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function submit() {
    if (busy || !email.current || !password.current) return;
    const mail = email.current,
      pass = password.current;
    setNotice("");
    setError("");
    if (!mail.value || !pass.value) {
      setError("Enter both your email and password.");
      (!mail.value ? mail : pass).focus();
      return;
    }
    if (!mail.validity.valid) {
      setError("Enter a valid email address.");
      mail.focus();
      return;
    }
    if (mail.value !== account.email || pass.value !== account.password) {
      setError("Those details don’t match. Use the demo account to continue.");
      pass.value = "";
      pass.focus();
      return;
    }
    mail.value = "";
    pass.value = "";
    show(false);
    setBusy(true);
    timer.current = setTimeout(() => {
      try {
        session.start();
        void navigate({ to: "/dashboard", replace: true });
      } catch {
        setError("Allow session storage in this tab to use the demo.");
        setBusy(false);
      }
    }, 450);
  }
  return (
    <main className="grid min-h-dvh bg-white p-4 lg:grid-cols-2 lg:p-6">
      <div className="flex flex-col px-2 py-4 sm:px-8 lg:py-6">
        <div className="mx-auto flex w-full max-w-lg items-center justify-between gap-2">
          <div className="max-w-40">
            <Logo network />
          </div>
          <DemoLabel />
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <p className="eyebrow">Customer portal</p>
          <h1 className="mt-3">Log in to your account</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Use the sample account below to explore the dashboard.
          </p>
          <form
            className="mt-8 space-y-5 text-sm"
            autoComplete="off"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
            onInput={() => {
              setError("");
              setNotice("");
            }}
          >
            <div>
              <label htmlFor="email" className="font-medium">
                Email address
              </label>
              <Input
                ref={email}
                id="email"
                autoComplete="off"
                type="email"
                required
                disabled={busy}
                placeholder="demo@example.com"
                className="mt-2 h-11 rounded-lg text-sm shadow-none"
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="font-medium">
                  Password
                </label>
                <button
                  type="button"
                  disabled={busy}
                  className="text-iris hover:underline"
                  onClick={() => {
                    setError("");
                    setNotice("Password recovery is not available in the demo.");
                  }}
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative mt-2">
                <Input
                  id="password"
                  ref={password}
                  type={visible ? "text" : "password"}
                  autoComplete="off"
                  required
                  disabled={busy}
                  placeholder="Enter demo password"
                  className="h-11 rounded-lg pr-12 text-sm shadow-none"
                />
                <button
                  type="button"
                  disabled={busy}
                  aria-label={visible ? "Hide password" : "Show password"}
                  onClick={() => show(!visible)}
                  className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted-foreground hover:text-iris"
                >
                  {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>
            {error && (
              <p role="alert" className="border-l-2 border-destructive pl-3">
                {error}
              </p>
            )}
            {notice && (
              <p role="status" className="text-iris-deep">
                {notice}
              </p>
            )}
            <div className="space-y-3 pt-1">
              <Button variant="ink" size="md" className="w-full" type="submit" disabled={busy}>
                {busy ? (
                  <>
                    <LoaderCircle className="motion-safe:animate-spin" />
                    Logging in…
                  </>
                ) : (
                  <>
                    Log in
                    <ArrowRight />
                  </>
                )}
              </Button>
              <Button
                variant="line"
                size="md"
                className="w-full"
                type="button"
                disabled={busy}
                onClick={() => {
                  email.current!.value = account.email;
                  password.current!.value = account.password;
                  setError("");
                  setNotice("Demo account filled. Select Log in to continue.");
                  show(false);
                }}
              >
                Use demo account
              </Button>
            </div>
          </form>
          <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
            Demo only. Please don’t enter real credentials.
          </p>
        </div>
      </div>
      <PortalArt />
    </main>
  );
}
