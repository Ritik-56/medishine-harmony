import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bell, Brain, HeartPulse, Pill, ShieldCheck, Sparkles, Stethoscope, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import AdherenceRing from "@/components/AdherenceRing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MediSync — AI Medication Adherence & Caretaker Monitoring" },
      { name: "description", content: "MediSync helps patients stay on track with smart reminders, OCR prescription scanning, and AI health assistance — with caretaker oversight." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero -z-10" />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl -z-10" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-accent/40 blur-3xl -z-10" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" /> AI-powered healthcare
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Never miss a dose, <span className="text-gradient">stay in sync</span> with your health.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              MediSync combines smart reminders, AI assistance and caretaker monitoring to make medication adherence effortless — for patients of every age.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 gradient-primary px-7 text-base text-primary-foreground shadow-soft hover:opacity-90">
                <Link to="/signup">Get started <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-7 text-base">
                <Link to="/dashboard">View demo</Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-success" /> HIPAA compliant</div>
              <div className="flex items-center gap-2"><Users className="h-5 w-5 text-primary" /> 50k+ families</div>
            </div>
          </div>

          <div className="relative">
            <div className="glass mx-auto max-w-md rounded-3xl p-6 shadow-elevated animate-float">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase text-muted-foreground">Today's adherence</div>
                  <div className="text-2xl font-bold">Excellent</div>
                </div>
                <AdherenceRing value={92} size={120} stroke={10} label="" />
              </div>
              <div className="mt-5 space-y-3">
                {[
                  { name: "Metformin", time: "08:00 AM", taken: true },
                  { name: "Lisinopril", time: "12:30 PM", taken: true },
                  { name: "Atorvastatin", time: "09:00 PM", taken: false },
                ].map((m) => (
                  <div key={m.name} className="flex items-center justify-between rounded-2xl border border-border bg-card p-3">
                    <div className="flex items-center gap-3">
                      <div className={`grid h-10 w-10 place-items-center rounded-xl ${m.taken ? "bg-success/15 text-success" : "bg-warning/15 text-warning"}`}>
                        <Pill className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium">{m.name}</div>
                        <div className="text-xs text-muted-foreground">{m.time}</div>
                      </div>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${m.taken ? "bg-success/15 text-success" : "bg-warning/15 text-warning"}`}>
                      {m.taken ? "Taken" : "Upcoming"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Everything you need for medication peace of mind</h2>
          <p className="mt-4 text-muted-foreground">Smart, gentle and built for real life.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Bell, title: "Smart Reminders", desc: "Personalized alerts based on your routine, with snooze and caretaker fallback." },
            { icon: Brain, title: "AI Assistant", desc: "Ask anything about side effects, interactions or symptoms — answered instantly." },
            { icon: Stethoscope, title: "Prescription OCR", desc: "Snap your prescription. We extract dosages and build your schedule automatically." },
            { icon: HeartPulse, title: "Adherence Insights", desc: "Beautiful charts that show progress and flag missed doses early." },
            { icon: Users, title: "Caretaker View", desc: "Family or nurses get a real-time overview and missed-dose alerts." },
            { icon: ShieldCheck, title: "Private & Secure", desc: "End-to-end encryption with HIPAA-grade infrastructure." },
          ].map((f) => (
            <div key={f.title} className="hover-lift rounded-3xl border border-border bg-card p-6">
              <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-primary text-primary-foreground shadow-soft">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI section */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Brain className="h-3.5 w-3.5" /> AI Healthcare Assistant
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A friendly expert, available 24/7</h2>
            <p className="mt-4 text-muted-foreground">Ask about your medication, log symptoms or get gentle nudges. The MediSync assistant is trained on trusted medical sources and personalized to your schedule.</p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Voice and text conversations", "Symptom triage suggestions", "Drug interaction warnings", "Multilingual support"].map((x) => (
                <li key={x} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> {x}</li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-3xl p-4 shadow-elevated">
            <div className="space-y-3">
              {[
                { from: "user", t: "Can I take ibuprofen with my blood pressure pill?" },
                { from: "ai", t: "Generally caution is advised — ibuprofen can reduce the effect of Lisinopril. Try acetaminophen instead, or check with your doctor." },
                { from: "user", t: "Remind me to take my evening dose at 9 pm." },
                { from: "ai", t: "Done ✅ I'll buzz you at 9:00 PM and notify your caretaker if missed." },
              ].map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${m.from === "user" ? "gradient-primary text-primary-foreground" : "bg-card border border-border"}`}>
                    {m.t}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Caretaker section */}
      <section id="about" className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
          {[
            { name: "Margaret W.", score: 96 },
            { name: "Robert L.", score: 78 },
            { name: "Anita P.", score: 88 },
            { name: "Carlos M.", score: 64 },
          ].map((p) => (
            <div key={p.name} className="rounded-3xl border border-border bg-card p-5 hover-lift">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full gradient-primary text-primary-foreground font-semibold">{p.name[0]}</div>
                <div>
                  <div className="text-sm font-semibold">{p.name}</div>
                  <div className="text-xs text-muted-foreground">Patient</div>
                </div>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-2xl font-bold">{p.score}%</div>
                  <div className="text-xs text-muted-foreground">7-day adherence</div>
                </div>
                <div className={`h-2 w-20 rounded-full ${p.score > 80 ? "bg-success/30" : "bg-warning/30"}`}>
                  <div className={`h-full rounded-full ${p.score > 80 ? "bg-success" : "bg-warning"}`} style={{ width: `${p.score}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/40 px-3 py-1 text-xs font-medium text-accent-foreground">
            <Users className="h-3.5 w-3.5" /> For Caretakers
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Care from anywhere, with confidence</h2>
          <p className="mt-4 text-muted-foreground">Monitor multiple patients in one dashboard. Get instant alerts on missed doses, schedule changes and concerning symptoms.</p>
          <Button asChild size="lg" className="mt-6 h-12 gradient-primary text-primary-foreground shadow-soft">
            <Link to="/caretaker">Open caretaker dashboard <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
