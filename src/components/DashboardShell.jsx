import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Pill, Upload, Bell, Users, Settings, LogOut, Menu, X, Bot } from "lucide-react";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";

const patientNav = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Schedule", to: "/schedule", icon: Pill },
  { label: "Prescription", to: "/prescription", icon: Upload },
  { label: "Reminders", to: "/dashboard", icon: Bell },
];
const caretakerNav = [
  { label: "Patients", to: "/caretaker", icon: Users },
  { label: "Schedule", to: "/schedule", icon: Pill },
  { label: "Prescription", to: "/prescription", icon: Upload },
];

export default function DashboardShell({ children, role = "patient", user, rightPanel }) {
  const [open, setOpen] = useState(false);
  const nav = role === "caretaker" ? caretakerNav : patientNav;
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
        <div className="flex items-center justify-between px-4 py-3 lg:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-lg border border-border lg:hidden">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Logo />
          </div>
          <div className="flex items-center gap-3">
            <button className="relative grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-muted">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-destructive" />
            </button>
            <div className="hidden text-right sm:block">
              <div className="text-sm font-semibold">{user?.name}</div>
              <div className="text-xs text-muted-foreground">{user?.id} · {role}</div>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-full gradient-primary text-primary-foreground font-semibold">
              {user?.name?.[0] ?? "U"}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-border bg-card transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex h-full flex-col p-4">
            <div className="mb-6 rounded-2xl gradient-hero p-4">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full gradient-primary text-primary-foreground text-lg font-bold">
                  {user?.name?.[0] ?? "U"}
                </div>
                <div>
                  <div className="font-semibold">{user?.name}</div>
                  <div className="text-xs text-muted-foreground">ID: {user?.id}</div>
                  <div className="mt-1 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium uppercase text-primary">{role}</div>
                </div>
              </div>
            </div>
            <nav className="flex-1 space-y-1">
              {nav.map((item) => {
                const active = path === item.to;
                return (
                  <Link key={item.label} to={item.to} onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${active ? "gradient-primary text-primary-foreground shadow-soft" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="space-y-1 border-t border-border pt-3">
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted">
                <Settings className="h-5 w-5" /> Settings
              </button>
              <Link to="/login" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted">
                <LogOut className="h-5 w-5" /> Logout
              </Link>
            </div>
          </div>
        </aside>
        {open && <div onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-black/40 lg:hidden" />}

        {/* Main */}
        <main className="min-w-0 flex-1">
          <div className={`mx-auto grid max-w-[1600px] gap-6 p-4 lg:p-6 ${rightPanel ? "xl:grid-cols-[1fr_360px]" : ""}`}>
            <div className="min-w-0 space-y-6">{children}</div>
            {rightPanel && <div className="min-w-0">{rightPanel}</div>}
          </div>
        </main>
      </div>
    </div>
  );
}
