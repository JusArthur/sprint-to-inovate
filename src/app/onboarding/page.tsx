"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SKILLS_TAXONOMY } from "@/data/projects";
import { Card, ProgressBar, Stepper, Tag } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";

const PROGRAM_FIELDS = [
  "Application Development",
  "Web Development",
  "Data Science",
  "Business Analytics",
  "Marketing",
  "Communications",
  "Design / UX",
  "Business",
  "Education",
];

const INTEREST_TAGS = [
  "frontend",
  "backend",
  "design",
  "data",
  "social impact",
  "career coaching",
  "community",
  "research",
  "events",
  "developer tools",
];

const GOALS = [
  "Stronger resume",
  "Paid work",
  "Networking",
  "Exploring careers",
  "Portfolio pieces",
];

export default function OnboardingPage() {
  const router = useRouter();
  const {
    state: { profile },
    updateProfile,
  } = useAppState();

  const [step, setStep] = useState(1);
  const [programField, setProgramField] = useState(
    profile?.programField ?? ""
  );
  const [skills, setSkills] = useState<string[]>(profile?.skills ?? []);
  const [interests, setInterests] = useState<string[]>(profile?.interests ?? []);
  const [availability, setAvailability] = useState(
    profile?.availabilityHoursPerWeek?.toString() ?? ""
  );
  const [goals, setGoals] = useState<string[]>(profile?.goals ?? []);
  const [error, setError] = useState<string | null>(null);

  const steps = ["Program", "Skills & Interests", "Availability & Goals"];

  function toggleItem(list: string[], value: string): string[] {
    return list.includes(value)
      ? list.filter((item) => item !== value)
      : [...list, value];
  }

  function handleNext() {
    setError(null);
    if (step === 1 && !programField) {
      setError("Choose a program or field of study.");
      return;
    }
    if (step === 2 && skills.length === 0) {
      setError("Select at least one skill so we can personalize matches.");
      return;
    }
    if (step === 3) {
      const availabilityNumber = Number(availability);
      if (!availability || Number.isNaN(availabilityNumber)) {
        setError("Enter your estimated hours per week.");
        return;
      }
      if (availabilityNumber <= 0 || availabilityNumber > 60) {
        setError("Availability should be between 1 and 60 hours/week.");
        return;
      }

      updateProfile({
        programField,
        skills,
        interests,
        availabilityHoursPerWeek: availabilityNumber,
        goals,
      });
      router.push("/dashboard");
      return;
    }
    setStep((s) => Math.min(3, s + 1));
  }

  function handleBack() {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  }

  const completionApprox = Math.round(((step - 1) / 3) * 100);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
          Onboarding
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          Tell us a bit about you.
        </h1>
        <p className="max-w-2xl text-sm text-zinc-300">
          In under two minutes, we will match you with projects that fit your
          skills, interests, and weekly availability.
        </p>
      </div>

      <Card className="space-y-6 p-5 sm:p-6">
        <Stepper steps={steps} currentStep={step} />

        <div className="space-y-6">
          {step === 1 && (
            <section className="space-y-4">
              <div>
                <h2 className="text-sm font-medium text-zinc-100">
                  What are you studying or focusing on?
                </h2>
                <p className="mt-1 text-xs text-zinc-400">
                  Pick the closest match. This helps us understand where WIL
                  projects fit in your journey.
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {PROGRAM_FIELDS.map((field) => {
                  const isActive = programField === field;
                  return (
                    <button
                      key={field}
                      type="button"
                      onClick={() => setProgramField(field)}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                        isActive
                          ? "border-sky-500 bg-sky-500/10 text-sky-50"
                          : "border-zinc-800 bg-zinc-950/40 text-zinc-200 hover:border-zinc-600 hover:bg-zinc-900"
                      }`}
                    >
                      <span>{field}</span>
                      {isActive && (
                        <span className="ml-2 h-1.5 w-1.5 rounded-full bg-sky-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 2 && (
            <section className="grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <div className="space-y-4">
                <div>
                  <h2 className="text-sm font-medium text-zinc-100">
                    Which skills do you want to practice?
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400">
                    You do not need to be an expert—this just guides project
                    recommendations.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SKILLS_TAXONOMY.map((skill) => {
                    const active = skills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => setSkills(toggleItem(skills, skill))}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                          active
                            ? "bg-sky-500 text-white shadow-sm shadow-sky-500/40"
                            : "bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4">
                <h3 className="text-xs font-medium text-zinc-100">
                  What themes sound exciting?
                </h3>
                <p className="text-[11px] text-zinc-400">
                  These help us explain{" "}
                  <span className="font-medium text-zinc-200">
                    why a project was recommended
                  </span>{" "}
                  and surface more relevant options.
                </p>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_TAGS.map((interest) => {
                    const active = interests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() =>
                          setInterests(toggleItem(interests, interest))
                        }
                        className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                          active
                            ? "bg-indigo-500/90 text-white"
                            : "bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <div className="space-y-4">
                <div>
                  <h2 className="text-sm font-medium text-zinc-100">
                    How many hours per week can you realistically commit?
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400">
                    We will match you with projects where the time expectations
                    are a good fit.
                  </p>
                </div>
                <div className="space-y-2">
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-50 outline-none ring-0 ring-sky-500/40 focus:border-sky-500 focus:ring-1"
                    placeholder="e.g. 6"
                  />
                  <p className="text-[11px] text-zinc-400">
                    Think about your courses, job, and other commitments. It is
                    okay if it is a rough estimate.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs font-medium text-zinc-100">
                    What are you hoping to get out of this?
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {GOALS.map((goal) => {
                      const active = goals.includes(goal);
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => setGoals(toggleItem(goals, goal))}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                            active
                              ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/40"
                              : "bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                          }`}
                        >
                          {goal}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="space-y-3 rounded-2xl border border-emerald-700/50 bg-emerald-950/40 p-4">
                <h3 className="text-xs font-medium text-emerald-50">
                  We will track this in your portfolio.
                </h3>
                <p className="text-[11px] text-emerald-100/90">
                  As you apply and complete projects, Riipen Compass will
                  quietly assemble bullet points and entries you can reuse for
                  resumes, LinkedIn, and future applications.
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Tag>Auto-generated portfolio entries</Tag>
                  <Tag>Badge progression</Tag>
                  <Tag>Career score</Tag>
                </div>
              </div>
            </section>
          )}

          <div className="space-y-2 rounded-xl bg-zinc-950/60 p-3 text-[11px] text-zinc-300">
            <div className="flex items-center justify-between">
              <span>Onboarding progress</span>
              <span>{completionApprox}%</span>
            </div>
            <ProgressBar value={completionApprox} />
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-300">{error}</p>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className="text-xs font-medium text-zinc-400 hover:text-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-4 py-1.5 text-xs font-medium text-white shadow-sm shadow-sky-500/40 transition hover:bg-sky-400"
            >
              {step === 3 ? "Finish & see matches" : "Continue"}
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}

