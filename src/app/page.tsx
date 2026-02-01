"use client";

import Link from "next/link";
import { Card } from "@/components/ui";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
      
      {/* 1. Hero Section */}
      <section className="space-y-6 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-medium text-slate-600">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Live Demo: Feedback Loop Engine
        </div>
        
        <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 tracking-tight text-balance">
          The Clarity Engine for <br/>
          <span className="text-slate-500">Work-Integrated Learning</span>
        </h1>
        
        <p className="text-lg text-slate-600 max-w-lg mx-auto leading-relaxed">
          Stop searching blindly. Riipen Compass connects students and employers through 
          <span className="font-semibold text-slate-900"> curated matches</span> and 
          <span className="font-semibold text-slate-900"> guaranteed 24h feedback</span>.
        </p>
      </section>

      {/* 2. Persona Selection (Demo Entry Points) */}
      <section className="grid sm:grid-cols-2 gap-6 w-full max-w-3xl">
        
        {/* Student Path */}
        <Link href="/student" className="group">
          <Card className="h-full p-8 text-left hover:border-emerald-500/50 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
            <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-50 transition-colors">
              🎓
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">I am a Student</h2>
            <p className="text-sm text-slate-500 mb-6">
              See your curated 3-5 matches. Apply in seconds. Get closure, not silence.
            </p>
            <span className="text-sm font-semibold text-emerald-600 flex items-center gap-1">
              Enter Student Demo &rarr;
            </span>
          </Card>
        </Link>

        {/* Employer Path */}
        <Link href="/employer" className="group">
          <Card className="h-full p-8 text-left hover:border-blue-500/50 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
            <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
              💼
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">I am an Employer</h2>
            <p className="text-sm text-slate-500 mb-6">
              Review AI-bucketed applicants. Send personalized feedback templates in one click.
            </p>
            <span className="text-sm font-semibold text-blue-600 flex items-center gap-1">
              Enter Employer Demo &rarr;
            </span>
          </Card>
        </Link>
      </section>

      {/* 3. Metrics / Trust */}
      <section className="grid grid-cols-3 gap-8 sm:gap-16 pt-8 border-t border-slate-100">
        <div>
          <div className="text-3xl font-bold text-slate-900">24h</div>
          <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mt-1">Avg Feedback Time</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-slate-900">92%</div>
          <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mt-1">Completion Rate</div>
        </div>
        <div>
          <div className="text-3xl font-bold text-slate-900">Zero</div>
          <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mt-1">Ghosting</div>
        </div>
      </section>

    </div>
  );
}