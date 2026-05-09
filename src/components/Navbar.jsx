import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";

const links = [
  { label: "Home", to: "/" },
  { label: "Features", to: "/#features" },
  { label: "About", to: "/#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="glass border-b border-border/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a key={l.label} href={l.to} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <Button asChild variant="ghost"><Link to="/login">Login</Link></Button>
            <Button asChild className="gradient-primary text-primary-foreground shadow-soft hover:opacity-90">
              <Link to="/signup">Sign up</Link>
            </Button>
          </div>
          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-lg border border-border md:hidden" aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <div className="border-t border-border/60 bg-background/95 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {links.map((l) => (
                <a key={l.label} href={l.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-base font-medium hover:bg-muted">
                  {l.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Button asChild variant="outline"><Link to="/login">Login</Link></Button>
                <Button asChild className="gradient-primary text-primary-foreground"><Link to="/signup">Sign up</Link></Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
