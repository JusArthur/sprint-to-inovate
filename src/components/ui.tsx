"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`card-clean ${className}`}>{children}</div>;
}

export function Badge({ children, type = "neutral" }: { children: ReactNode, type?: "neutral" | "success" | "warning" | "error" }) {
  const styles = {
    neutral: "bg-slate-100 text-slate-600",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-100",
    warning: "bg-amber-50 text-amber-700 border border-amber-100",
    error: "bg-rose-50 text-rose-700 border border-rose-100",
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${styles[type]}`}>
      {children}
    </span>
  );
}

export function TopNav() {
  const pathname = usePathname();
  
  const navLinks = [
    { href: "/", label: "Explore" },
    { href: "/employer", label: "Employer View" }, // Merged for demo purposes
  ];

  return (
    <nav className="border-b border-slate-200 bg-white sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-semibold text-slate-900 tracking-tight">Riipen Compass</span>
          <div className="flex gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href ? "text-slate-900" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="text-xs text-slate-400 font-mono">
          Demo: Feedback Loop
        </div>
      </div>
    </nav>
  );
}