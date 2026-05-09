import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pill, Plus, Clock, Calendar, X } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "Medication Schedule — MediSync" },
      { name: "description", content: "Build and manage your medication schedule." },
    ],
  }),
  component: Schedule,
});

const user = { name: "Margaret Wilson", id: "MS-481209", role: "patient" };
const initial = [
  { name: "Metformin", dose: "500 mg", times: ["08:00", "20:00"], duration: "Ongoing", color: "primary" },
  { name: "Lisinopril", dose: "10 mg", times: ["12:30"], duration: "90 days", color: "accent" },
  { name: "Vitamin D", dose: "1000 IU", times: ["14:00"], duration: "Ongoing", color: "success" },
];

function Schedule() {
  const [meds, setMeds] = useState(initial);
  const [showAdd, setShowAdd] = useState(false);
  const [draft, setDraft] = useState({ name: "", dose: "", times: ["08:00"], duration: "30 days" });

  const addMed = () => {
    if (!draft.name) return;
    setMeds([{ ...draft, color: "primary" }, ...meds]);
    setDraft({ name: "", dose: "", times: ["08:00"], duration: "30 days" });
    setShowAdd(false);
  };

  return (
    <DashboardShell role="patient" user={user}>
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Medication Schedule</h1>
          <p className="text-sm text-muted-foreground">Plan your meds, dosages and reminders.</p>
        </div>
        <Button onClick={() => setShowAdd(true)} className="gradient-primary text-primary-foreground shadow-soft">
          <Plus className="mr-1 h-4 w-4" /> Add medicine
        </Button>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {meds.map((m, i) => (
          <div key={i} className="rounded-3xl border border-border bg-card p-5 shadow-soft hover-lift">
            <div className="flex items-start justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-primary text-primary-foreground"><Pill className="h-6 w-6" /></div>
              <button className="text-muted-foreground hover:text-destructive" onClick={() => setMeds(meds.filter((_, j) => j !== i))}><X className="h-4 w-4" /></button>
            </div>
            <h3 className="mt-3 text-lg font-semibold">{m.name}</h3>
            <p className="text-sm text-muted-foreground">{m.dose}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {m.times.map((t) => (
                <span key={t} className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"><Clock className="h-3 w-3" /> {t}</span>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground"><Calendar className="h-3.5 w-3.5" /> {m.duration}</div>
          </div>
        ))}
      </section>

      {/* Timeline */}
      <section className="rounded-3xl border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold">Today's timeline</h3>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
          <ul className="space-y-5">
            {["08:00 — Metformin 500mg","12:30 — Lisinopril 10mg","14:00 — Vitamin D","20:00 — Metformin 500mg"].map((t, i) => (
              <li key={i} className="relative pl-12">
                <span className="absolute left-2 top-1 grid h-5 w-5 place-items-center rounded-full gradient-primary text-primary-foreground"><Pill className="h-3 w-3" /></span>
                <div className="rounded-xl border border-border bg-muted/40 p-3 text-sm font-medium">{t}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {showAdd && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-elevated animate-fade-in-up">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Add medicine</h3>
              <button onClick={() => setShowAdd(false)} className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <Field label="Medicine name" value={draft.name} onChange={(v) => setDraft({ ...draft, name: v })} placeholder="e.g. Atorvastatin" />
              <Field label="Dosage" value={draft.dose} onChange={(v) => setDraft({ ...draft, dose: v })} placeholder="e.g. 20 mg" />
              <div>
                <label className="mb-2 block text-sm font-medium">Times</label>
                <div className="flex flex-wrap gap-2">
                  {draft.times.map((t, i) => (
                    <input key={i} type="time" value={t}
                      onChange={(e) => { const nt = [...draft.times]; nt[i] = e.target.value; setDraft({ ...draft, times: nt }); }}
                      className="rounded-xl border border-input bg-background px-3 py-2 text-sm" />
                  ))}
                  <button onClick={() => setDraft({ ...draft, times: [...draft.times, "12:00"] })} className="rounded-xl border border-dashed border-border px-3 py-2 text-sm">+ Add time</button>
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Duration</label>
                <select value={draft.duration} onChange={(e) => setDraft({ ...draft, duration: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm">
                  {["7 days","14 days","30 days","60 days","90 days","Ongoing"].map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <Button onClick={addMed} className="w-full gradient-primary text-primary-foreground">Save medicine</Button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
    </div>
  );
}
