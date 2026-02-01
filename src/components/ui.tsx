"use client";

import Link from "next/link";
import Image from "next/image"; // Keep this if you have the logo
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`bg-white border border-slate-200 rounded-xl shadow-sm p-5 ${className}`}>{children}</div>;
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
  
  // UPDATED LINKS
  const navLinks = [
    { href: "/student", label: "Student Demo" },
    { href: "/employer", label: "Employer Demo" },
  ];

  return (
    <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 group">
            {/* Logo Placeholder - Matches your previous setup */}
            <div className="relative h-8 w-8 overflow-hidden rounded-lg bg-slate-900 flex items-center justify-center text-white font-bold text-xs shadow-sm group-hover:bg-emerald-600 transition-colors">
               {/* Use <Image /> here if you have logo.png, otherwise Text */}
               RC
            </div>
            
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 tracking-tight leading-none group-hover:text-emerald-600 transition-colors">
                Riipen Compass
              </span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                Clarity Engine
              </span>
            </div>
          </Link>

          <div className="hidden sm:flex gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    isActive 
                    ? "bg-slate-100 text-slate-900" 
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
        
        {/* Mobile / Extra Info */}
        <div className="text-xs text-slate-400 font-mono hidden sm:block">
          v2.0 (Calm Mode)
        </div>
      </div>
    </nav>
  );
}