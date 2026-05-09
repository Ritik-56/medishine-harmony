import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, User, ArrowRight, HeartPulse, Users } from "lucide-react";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — MediSync" },
      { name: "description", content: "Create your MediSync account as a patient or caretaker." },
    ],
  }),
  component: Signup,
});

function Signup() {
  const [role, setRole] = useState("patient");
  const navigate = useNavigate();
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center bg-background p-6 sm:p-12 order-2 lg:order-1">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <h1 className="text-3xl font-bold">Create your account</h1>
          <p className="mt-2 text-muted-foreground">Join MediSync in less than a minute.</p>

          {/* Role */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[
              { id: "patient", label: "Patient", desc: "Track my medication", icon: HeartPulse },
              { id: "caretaker", label: "Caretaker", desc: "Care for others", icon: Users },
            ].map((r) => {
              const active = role === r.id;
              return (
                <button key={r.id} type="button" onClick={() => setRole(r.id)}
                  className={`group relative rounded-2xl border-2 p-4 text-left transition ${active ? "border-primary bg-primary/5 shadow-soft" : "border-border hover:border-primary/40"}`}>
                  <div className={`grid h-10 w-10 place-items-center rounded-xl transition ${active ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                    <r.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-3 font-semibold">{r.label}</div>
                  <div className="text-xs text-muted-foreground">{r.desc}</div>
                  {active && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />}
                </button>
              );
            })}
          </div>

          <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); navigate({ to: role === "caretaker" ? "/caretaker" : "/dashboard" }); }}>
            <Field icon={User} label="Full name" placeholder="Jane Doe" />
            <Field icon={Mail} label="Email" type="email" placeholder="you@example.com" />
            <Field icon={Lock} label="Password" type="password" placeholder="At least 8 characters" />
            <label className="flex items-start gap-2 text-sm text-muted-foreground">
              <input type="checkbox" className="mt-0.5 h-4 w-4 rounded border-input" />
              <span>I agree to the <a href="#" className="text-primary hover:underline">Terms</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>.</span>
            </label>
            <Button type="submit" className="h-12 w-full gradient-primary text-base text-primary-foreground shadow-soft">
              Create account <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link>
          </p>
        </div>
      </div>

      <div className="relative hidden overflow-hidden gradient-hero lg:block order-1 lg:order-2">
        <div className="absolute inset-0 grid place-items-center p-12">
          <div className="max-w-md text-center">
            <h2 className="text-4xl font-bold leading-tight">Care that <span className="text-gradient">syncs</span> with life.</h2>
            <p className="mt-4 text-muted-foreground">Whether you're managing your own meds or caring for a loved one, MediSync keeps everyone in the loop.</p>
            <div className="mt-10 glass rounded-3xl p-6 text-left shadow-elevated animate-float">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full gradient-primary text-primary-foreground"><HeartPulse className="h-5 w-5" /></div>
                <div>
                  <div className="text-sm font-semibold">"Mom hasn't missed a dose in 3 months."</div>
                  <div className="text-xs text-muted-foreground">— Sarah, caretaker</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input {...props} className="w-full rounded-xl border border-input bg-card py-3 pl-10 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring" />
      </div>
    </div>
  );
}
