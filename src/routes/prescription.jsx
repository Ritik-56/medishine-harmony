import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Upload, FileImage, Loader2, CheckCircle2, X, Pill } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/prescription")({
  head: () => ({
    meta: [
      { title: "Upload Prescription — MediSync" },
      { name: "description", content: "Upload a prescription and we'll build your schedule with OCR." },
    ],
  }),
  component: Prescription,
});

const user = { name: "Margaret Wilson", id: "MS-481209", role: "patient" };

function Prescription() {
  const [file, setFile] = useState(null);
  const [drag, setDrag] = useState(false);
  const [stage, setStage] = useState("idle"); // idle | processing | done
  const [meds, setMeds] = useState([]);

  const handle = (f) => {
    if (!f) return;
    setFile(URL.createObjectURL(f));
    setStage("processing");
    setTimeout(() => {
      setMeds([
        { name: "Amoxicillin", dose: "500 mg", freq: "3x daily", duration: "7 days" },
        { name: "Paracetamol", dose: "650 mg", freq: "As needed", duration: "5 days" },
        { name: "Cetirizine", dose: "10 mg", freq: "Once at night", duration: "10 days" },
      ]);
      setStage("done");
    }, 2200);
  };

  return (
    <DashboardShell role="patient" user={user}>
      <section>
        <h1 className="text-2xl font-bold">Upload prescription</h1>
        <p className="text-sm text-muted-foreground">We'll scan and extract your medicines automatically.</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files[0]); }}
          className={`relative grid min-h-[360px] place-items-center rounded-3xl border-2 border-dashed p-6 text-center transition ${drag ? "border-primary bg-primary/5" : "border-border bg-card"}`}>
          {!file ? (
            <div>
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl gradient-primary text-primary-foreground shadow-soft animate-float">
                <Upload className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">Drag & drop your prescription</h3>
              <p className="mt-1 text-sm text-muted-foreground">PNG, JPG or PDF, up to 10 MB</p>
              <label className="mt-5 inline-block cursor-pointer rounded-xl gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft">
                <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => handle(e.target.files[0])} />
                Browse files
              </label>
            </div>
          ) : (
            <div className="w-full">
              <button onClick={() => { setFile(null); setStage("idle"); setMeds([]); }} className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-background border border-border"><X className="h-4 w-4" /></button>
              <img src={file} alt="Prescription preview" className="mx-auto max-h-[320px] rounded-xl object-contain" />
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold">Extracted medicines</h3>
          <p className="text-sm text-muted-foreground">Review and edit before confirming.</p>

          {stage === "idle" && (
            <div className="mt-10 grid place-items-center text-center text-sm text-muted-foreground">
              <FileImage className="mb-2 h-10 w-10 text-muted-foreground/60" />
              Upload a prescription to begin.
            </div>
          )}

          {stage === "processing" && (
            <div className="mt-10 grid place-items-center text-center">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <div className="mt-3 font-medium">Reading your prescription…</div>
              <div className="text-xs text-muted-foreground">OCR + AI parsing</div>
            </div>
          )}

          {stage === "done" && (
            <div className="mt-4 space-y-3">
              {meds.map((m, i) => (
                <div key={i} className="rounded-2xl border border-border p-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl gradient-primary text-primary-foreground"><Pill className="h-5 w-5" /></div>
                    <input value={m.name} onChange={(e) => { const n = [...meds]; n[i].name = e.target.value; setMeds(n); }}
                      className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm font-semibold" />
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <input value={m.dose} onChange={(e) => { const n = [...meds]; n[i].dose = e.target.value; setMeds(n); }} className="rounded-lg border border-input bg-background px-2 py-1.5 text-sm" />
                    <input value={m.freq} onChange={(e) => { const n = [...meds]; n[i].freq = e.target.value; setMeds(n); }} className="rounded-lg border border-input bg-background px-2 py-1.5 text-sm" />
                    <input value={m.duration} onChange={(e) => { const n = [...meds]; n[i].duration = e.target.value; setMeds(n); }} className="rounded-lg border border-input bg-background px-2 py-1.5 text-sm" />
                  </div>
                </div>
              ))}
              <Button asChild className="w-full gradient-primary text-primary-foreground shadow-soft">
                <Link to="/schedule"><CheckCircle2 className="mr-1 h-4 w-4" /> Confirm schedule</Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </DashboardShell>
  );
}
