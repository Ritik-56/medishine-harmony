import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Pill, Plus, AlarmClock, AlertTriangle, CheckCircle2, Calendar, Upload } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";
import AdherenceRing from "@/components/AdherenceRing";
import AIChat from "@/components/AIChat";
import ReminderModal from "@/components/ReminderModal";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — MediSync" },
      { name: "description", content: "Your medication adherence dashboard." },
    ],
  }),
  component: Dashboard,
});

const user = { name: "Margaret Wilson", id: "MS-481209", role: "patient" };
const today = [
  { name: "Metformin", dose: "500 mg", time: "08:00 AM", status: "taken" },
  { name: "Lisinopril", dose: "10 mg", time: "12:30 PM", status: "taken" },
  { name: "Vitamin D", dose: "1000 IU", time: "02:00 PM", status: "upcoming" },
  { name: "Atorvastatin", dose: "20 mg", time: "09:00 PM", status: "upcoming" },
];
const upcoming = [
  { name: "Vitamin D", in: "in 35 min", time: "02:00 PM" },
  { name: "Atorvastatin", in: "in 7 hr", time: "09:00 PM" },
];
const missed = [{ name: "Aspirin", time: "Yesterday 09:00 PM", dose: "75 mg" }];

function Dashboard() {
  const [showReminder, setShowReminder] = useState(false);
  return (
    <DashboardShell role="patient" user={user} rightPanel={<AIChat />}>
      <ReminderModal open={showReminder} medicine={{ name: "Vitamin D", dose: "1000 IU", instruction: "With water" }} onTaken={() => setShowReminder(false)} onMissed={() => setShowReminder(false)} />

      {/* Greeting + ring */}
      <section className="grid gap-6 lg:grid-cols-[auto_1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-sm uppercase tracking-wider text-muted-foreground">Adherence Score</h2>
          <div className="mt-2 flex justify-center"><AdherenceRing value={86} /></div>
          <p className="mt-2 text-center text-sm text-muted-foreground">Last 30 days</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat icon={CheckCircle2} label="Doses taken" value="124" sub="this month" tone="success" />
          <Stat icon={AlertTriangle} label="Missed" value="6" sub="this month" tone="warning" />
          <Stat icon={Pill} label="Active meds" value="4" sub="2 chronic" tone="primary" />
          <div className="sm:col-span-3 rounded-3xl gradient-hero p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-sm uppercase tracking-wider text-muted-foreground">Quick actions</div>
                <h3 className="mt-1 text-xl font-semibold">What would you like to do?</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setShowReminder(true)} className="gradient-primary text-primary-foreground shadow-soft">
                  <AlarmClock className="mr-1 h-4 w-4" /> Test reminder
                </Button>
                <Button asChild variant="outline" className="bg-card"><Link to="/schedule"><Plus className="mr-1 h-4 w-4" /> Add medicine</Link></Button>
                <Button asChild variant="outline" className="bg-card"><Link to="/prescription"><Upload className="mr-1 h-4 w-4" /> Upload Rx</Link></Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Today */}
      <section className="rounded-3xl border border-border bg-card p-6 shadow-soft">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Today's medicines</h3>
          <span className="text-sm text-muted-foreground">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {today.map((m) => (
            <div key={m.name} className="flex items-center justify-between rounded-2xl border border-border p-4 hover-lift">
              <div className="flex items-center gap-3">
                <div className={`grid h-12 w-12 place-items-center rounded-2xl ${m.status === "taken" ? "bg-success/15 text-success" : "bg-primary/10 text-primary"}`}>
                  <Pill className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">{m.name}</div>
                  <div className="text-xs text-muted-foreground">{m.dose} · {m.time}</div>
                </div>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${m.status === "taken" ? "bg-success/15 text-success" : "bg-primary/10 text-primary"}`}>
                {m.status === "taken" ? "Taken" : "Upcoming"}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><AlarmClock className="h-5 w-5 text-primary" /> Upcoming reminders</h3>
          <ul className="space-y-3">
            {upcoming.map((u) => (
              <li key={u.name} className="flex items-center justify-between rounded-xl bg-muted/60 p-3">
                <div>
                  <div className="font-medium">{u.name}</div>
                  <div className="text-xs text-muted-foreground">{u.time}</div>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{u.in}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><AlertTriangle className="h-5 w-5 text-warning" /> Missed doses</h3>
          {missed.length === 0 ? (
            <p className="text-sm text-muted-foreground">All caught up — great job! 🎉</p>
          ) : (
            <ul className="space-y-3">
              {missed.map((m) => (
                <li key={m.name} className="flex items-center justify-between rounded-xl border border-warning/30 bg-warning/5 p-3">
                  <div>
                    <div className="font-medium">{m.name} <span className="text-xs text-muted-foreground">({m.dose})</span></div>
                    <div className="text-xs text-muted-foreground">{m.time}</div>
                  </div>
                  <Button size="sm" variant="outline">Reschedule</Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-card p-6">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><Calendar className="h-5 w-5 text-primary" /> Weekly schedule</h3>
        <div className="grid grid-cols-7 gap-2">
          {["M","T","W","T","F","S","S"].map((d, i) => (
            <div key={i} className="rounded-2xl border border-border p-3 text-center">
              <div className="text-xs text-muted-foreground">{d}</div>
              <div className="mt-1 text-lg font-bold">{10 + i}</div>
              <div className="mt-2 flex justify-center gap-0.5">
                {[0,1,2,3].map((k) => <span key={k} className={`h-1.5 w-1.5 rounded-full ${k < (i % 4 + 1) ? "bg-primary" : "bg-muted"}`} />)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </DashboardShell>
  );
}

function Stat({ icon: Icon, label, value, sub, tone }) {
  const tones = {
    success: "bg-success/15 text-success",
    warning: "bg-warning/15 text-warning",
    primary: "bg-primary/10 text-primary",
  };
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-soft hover-lift">
      <div className={`grid h-10 w-10 place-items-center rounded-xl ${tones[tone]}`}><Icon className="h-5 w-5" /></div>
      <div className="mt-3 text-2xl font-bold">{value}</div>
      <div className="text-sm font-medium">{label}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}
