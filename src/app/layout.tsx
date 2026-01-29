import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppStateProvider } from "@/context/AppStateContext";
import { TopNav } from "@/components/ui";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * README (prototype notes)
 *
 * Riipen Compass is a student-facing prototype built with:
 * - Next.js 16 (App Router) + TypeScript
 * - Tailwind CSS v4 (modern mobile-first UI)
 * - Local mock JSON-style data (no external backend)
 *
 * To run locally:
 * - npm install
 * - npm run dev
 *
 * What this prototype demonstrates:
 * - AI-style guided matching between a student profile and WIL projects
 * - Onboarding wizard, project dashboard, project details, portfolio builder, progress & badges
 * - LocalStorage-powered state so students can return to their progress
 */

export const metadata: Metadata = {
  title: "Riipen Compass",
  description:
    "Discover work-integrated learning projects, understand eligibility, and build a career portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 text-zinc-50`}
      >
        <AppStateProvider>
          <TopNav />
          <main className="mx-auto min-h-[calc(100vh-3.5rem)] max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
            {children}
          </main>
        </AppStateProvider>
      </body>
    </html>
  );
}
