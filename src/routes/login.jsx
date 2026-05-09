import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Activity } from "lucide-react";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — MediSync" },
      { name: "description", content: "Log in to your MediSync account." },
    ],
  }),
  component: Login,
});

function Login() {
  const [show, setShow] = useState(false);
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left visual */}
      <div className="relative hidden overflow-hidden gradient-hero lg:block">
        <div className="absolute inset-0 grid place-items-center p-12">
          <div className="max-w-md text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl gradient-primary text-primary-foreground shadow-elevated animate-float">
              <Activity className="h-10 w-10" />
            </div>
            <h2 className="mt-8 text-4xl font-bold leading-tight">Welcome back to <span className="text-gradient">MediSync</span></h2>
            <p className="mt-4 text-muted-foreground">Your medication, simplified. Sign in to continue your care journey.</p>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {["98%", "24/7", "50k+"].map((s, i) => (
                <div key={i} className="glass rounded-2xl p-4">
                  <div className="text-2xl font-bold text-gradient">{s}</div>
                  <div className="text-xs text-muted-foreground">{["Adherence","AI Care","Patients"][i]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center bg-background p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <h1 className="text-3xl font-bold">Sign in</h1>
          <p className="mt-2 text-muted-foreground">Enter your credentials to access your dashboard.</p>

          <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <Field icon={Mail} label="Email" type="email" placeholder="you@example.com" />
            <div>
              <label className="mb-2 block text-sm font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input type={show ? "text" : "password"} placeholder="••••••••"
                  className="w-full rounded-xl border border-input bg-card py-3 pl-10 pr-10 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring" />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 rounded border-input" /> Remember me</label>
              <a href="#" className="font-medium text-primary hover:underline">Forgot password?</a>
            </div>

            <Button asChild className="h-12 w-full gradient-primary text-base text-primary-foreground shadow-soft">
              <Link to="/dashboard">Sign in <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to MediSync? <Link to="/signup" className="font-semibold text-primary hover:underline">Create an account</Link>
          </p>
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
