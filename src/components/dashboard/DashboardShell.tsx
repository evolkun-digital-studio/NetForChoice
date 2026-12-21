"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Layers,
  ReceiptText,
  Headphones,
  User,
  LogOut,
  Menu,
  ChevronDown,
  RotateCcw,
  Building2,
} from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/sections/Header";
import { account } from "./demo";
import { DemoLabel } from "./DemoLabel";

const sections = [
  ["My plans", Layers],
  ["Billing and payments", ReceiptText],
  ["Support", Headphones],
  ["Profile", User],
] as const;
type Controls = { logout: () => void; unavailable: (name: string) => void; reset: () => void };

function Navigation({
  logout,
  unavailable,
  close,
}: {
  logout: () => void;
  unavailable: Controls["unavailable"];
  close?: () => void;
}) {
  return (
    <div className="flex h-full flex-col overflow-y-auto" data-lenis-prevent>
      <div className="flex h-16 shrink-0 items-center border-b px-6">
        <Logo network size="header" />
      </div>
      <nav aria-label="Customer dashboard" className="flex flex-col gap-1 p-4 text-sm">
        <Link
          href="/dashboard"
          onClick={() => close?.()}
          aria-current="page"
          className="flex min-h-11 items-center gap-3 rounded-xl bg-iris-soft px-3 font-medium text-iris"
        >
          <LayoutDashboard className="size-4" aria-hidden />
          Overview
        </Link>
        {sections.map(([title, Icon]) => (
          <button
            type="button"
            key={title}
            onClick={() => {
              close?.();
              unavailable(title);
            }}
            className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-ink/80 transition-colors hover:bg-mist hover:text-iris"
          >
            <Icon className="size-4 shrink-0" aria-hidden />
            {title}
          </button>
        ))}
      </nav>
      <div className="mt-auto p-4">
        <div className="flex items-center gap-3 border-b px-2 py-4">
          <Building2 className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <div>
            <p className="text-xs text-muted-foreground">Organisation</p>
            <p className="mt-1 text-sm">{account.company}</p>
          </div>
        </div>
        <button
          className="mt-3 flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm transition-colors hover:bg-mist hover:text-iris"
          onClick={logout}
        >
          <LogOut className="size-4" aria-hidden />
          Log out
        </button>
      </div>
    </div>
  );
}
export function DashboardShell({ children, ...controls }: Controls & { children: ReactNode }) {
  const [drawer, setDrawer] = useState(false);
  return (
    <div className="min-h-dvh bg-mist text-sm text-ink lg:grid lg:grid-cols-[auto_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh w-60 border-r bg-white lg:block">
        <Navigation {...controls} />
      </aside>
      <div className="min-w-0">
        <header className="flex h-16 items-center gap-2 border-b bg-white px-4 sm:gap-4 sm:px-6 lg:px-8">
          <Sheet open={drawer} onOpenChange={setDrawer}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0" aria-describedby={undefined}>
              <SheetTitle className="sr-only">Customer navigation</SheetTitle>
              <Navigation {...controls} close={() => setDrawer(false)} />
            </SheetContent>
          </Sheet>
          <span className="hidden font-medium sm:inline">Overview</span>
          <div className="ml-auto">
            <DemoLabel />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger
              className="flex min-h-10 items-center gap-2 rounded-xl px-1 hover:bg-mist sm:px-3"
              aria-label="Account menu"
            >
              <span className="grid size-8 place-items-center rounded-full bg-iris text-xs font-medium text-white">
                {account.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </span>
              <span className="hidden sm:inline">{account.name}</span>
              <ChevronDown className="size-4" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-xl p-2 shadow-soft">
              <DropdownMenuLabel>
                {account.name}
                <span className="block text-xs font-normal text-muted-foreground">
                  {account.email}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => controls.unavailable("Profile")}>
                <User />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={controls.reset}>
                <RotateCcw />
                Reset demo
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={controls.logout}>
                <LogOut />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="container-x space-y-5 py-6 sm:py-8">{children}</main>
      </div>
    </div>
  );
}
