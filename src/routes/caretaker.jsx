import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Bell, AlertTriangle, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/caretaker")({
  head: () => ({
    meta: [
      { title: "Caretaker — MediSync" },
      { name: "description", content: "Monitor patients and missed doses in one place." },
    ],
  }),
  component: Caretaker,
});

const user = { name: "Sarah Chen", id: "CT-300191", role: "caretaker" };

const patients = [
  { id: 1, name: "Margaret Wilson", age: 72, adherence: 96, missed: 0, condition: "Diabetes, Hypertension", next: "Vitamin D · 2:00 PM", status: "good" },
  { id: 2, name: "Robert Lee", age: 68, adherence: 78, missed: 2, condition: "Cardiac", next: "Atenolol · 6:00 PM", status: "warn" },
  { id: 3, name: "Anita Patel", age: 75, adherence: 88, missed: 1, condition: "Arthritis", next: "Ibuprofen · 8:00 PM", status: "good" },
  { id: 4, name: "Carlos Mendes", age: 80, adherence: 64, missed: 4, condition: "Dementia care", next: "Donepezil · 9:00 PM", status: "alert" },
  { id: 5, name: "Eleanor Hayes", age: 70, adherence: 92, missed: 0, condition: "Thyroid", next: "Levothyroxine · 7:00 AM", status: "good" },
  { id: 6, name: "Henry O'Connor", age: 77, adherence: 81, missed: 1, condition: "COPD", next: "Inhaler · 10:00 PM", status: "warn" },
];

const alerts = [
  { name: "Carlos Mendes", text: "Missed Donepezil dose at 9:00 PM", time: "12 min ago", level: "high" },
  { name: "Robert Lee", text: "Late on evening medication", time: "1 hr ago", level: "med" },
  { name: "Anita Patel", text: "Reported mild dizziness via chat", time: "3 hr ago", level: "low" },
];

function Caretaker() {
  const [q, setQ] = useState("");
  const filtered = patients.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <DashboardShell role="caretaker" user={user}>
      <section className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Patients", value: patients.length, icon: CheckCircle2, tone: "primary" },
          { label: "Avg adherence", value: "83%", icon: CheckCircle2, tone: "success" },
          { label: "Missed today", value: 8, icon: AlertTriangle, tone: "warning" },
          { label: "Active alerts", value: alerts.length, icon: Bell, tone: "destructive" },
        ].map((s) => (
          <div key={s.label} className="rounded-3xl border border-border bg-card p-5 shadow-soft hover-lift">
            <div className={`grid h-10 w-10 place-items-center rounded-xl ${
              s.tone === "primary" ? "bg-primary/10 text-primary" :
              s.tone === "success" ? "bg-success/15 text-success" :
              s.tone === "warning" ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive"
            }`}><s.icon className="h-5 w-5" /></div>
            <div className="mt-3 text-2xl font-bold">{s.value}</div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-border bg-card p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">Your patients</h3>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search patients..."
              className="w-full rounded-full border border-input bg-background py-2.5 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="rounded-2xl border border-border p-5 hover-lift">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-full gradient-primary text-primary-foreground font-semibold">{p.name[0]}</div>
                  <div>
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-xs text-muted-foreground">Age {p.age} · {p.condition}</div>
                  </div>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${p.status === "good" ? "bg-success/15 text-success" : p.status === "warn" ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive"}`}>{p.status}</span>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-2xl font-bold">{p.adherence}%</div>
                  <div className="text-xs text-muted-foreground">7-day adherence</div>
                </div>
                <div className="w-24">
                  <div className="h-2 rounded-full bg-muted">
                    <div className={`h-full rounded-full ${p.adherence > 80 ? "bg-success" : p.adherence > 70 ? "bg-warning" : "bg-destructive"}`} style={{ width: `${p.adherence}%` }} />
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-muted/60 p-3 text-xs">
                <div className="text-muted-foreground">Next dose</div>
                <div className="font-medium">{p.next}</div>
              </div>

              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1"><MessageCircle className="mr-1 h-4 w-4" />Message</Button>
                <Button size="sm" className="flex-1 gradient-primary text-primary-foreground"><Phone className="mr-1 h-4 w-4" />Call</Button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div className="col-span-full py-10 text-center text-sm text-muted-foreground">No patients match your search.</div>}
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-card p-6">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold"><Bell className="h-5 w-5 text-primary" /> Recent alerts</h3>
        <ul className="space-y-3">
          {alerts.map((a, i) => (
            <li key={i} className={`flex items-start justify-between gap-4 rounded-2xl border p-4 ${a.level === "high" ? "border-destructive/30 bg-destructive/5" : a.level === "med" ? "border-warning/30 bg-warning/5" : "border-border bg-muted/40"}`}>
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 grid h-9 w-9 place-items-center rounded-full ${a.level === "high" ? "bg-destructive/15 text-destructive" : a.level === "med" ? "bg-warning/15 text-warning" : "bg-primary/10 text-primary"}`}>
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-medium">{a.name}</div>
                  <div className="text-sm text-muted-foreground">{a.text}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{a.time}</div>
                </div>
              </div>
              <Button size="sm" variant="outline">View</Button>
            </li>
          ))}
        </ul>
      </section>
    </DashboardShell>
  );
}
