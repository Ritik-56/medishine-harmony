import { Pill, Check, X } from "lucide-react";

export default function ReminderModal({ open, medicine, onTaken, onMissed }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur-sm animate-fade-in-up">
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-elevated">
        <div className="mx-auto grid h-28 w-28 place-items-center rounded-full gradient-primary text-primary-foreground animate-pulse-ring">
          <Pill className="h-14 w-14" />
        </div>
        <p className="mt-6 text-sm uppercase tracking-widest text-muted-foreground">Time for your medicine</p>
        <h2 className="mt-2 text-4xl font-bold">{medicine?.name ?? "Metformin"}</h2>
        <p className="mt-2 text-lg text-muted-foreground">{medicine?.dose ?? "500 mg"} · {medicine?.instruction ?? "After breakfast"}</p>

        <div className="mt-8 grid gap-3">
          <button onClick={onTaken} className="flex h-16 items-center justify-center gap-2 rounded-2xl gradient-primary text-xl font-bold text-primary-foreground shadow-soft transition hover:opacity-90">
            <Check className="h-7 w-7" /> TAKEN
          </button>
          <button onClick={onMissed} className="flex h-14 items-center justify-center gap-2 rounded-2xl border-2 border-destructive text-lg font-semibold text-destructive transition hover:bg-destructive/10">
            <X className="h-6 w-6" /> MISSED
          </button>
        </div>
      </div>
    </div>
  );
}
