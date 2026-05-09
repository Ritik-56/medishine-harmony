import { Activity } from "lucide-react";
import { Link } from "@tanstack/react-router";

export default function Logo({ className = "" }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <div className="grid h-9 w-9 place-items-center rounded-xl gradient-primary shadow-soft">
        <Activity className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold tracking-tight">
        Medi<span className="text-gradient">Sync</span>
      </span>
    </Link>
  );
}
