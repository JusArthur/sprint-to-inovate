"use client";

import { useState } from "react";
import { Card, BadgePill, Tag } from "@/components/ui";

// Define types for the candidate data
type CompletedProject = {
  title: string;
  program: string;
  skillsUsed: string[];
};

type Candidate = {
  id: string;
  name: string;
  role: string;
  skills: string[];
  completedProjects: CompletedProject[];
  bio: string;
  availability: string;
  xp: number;    // Added: Total Experience Points
  level: number; // Added: Current Level
};

// Mock data with XP and Level added
const MOCK_CANDIDATES: Candidate[] = [
  {
    id: "c1",
    name: "Alex Rivera",
    role: "Frontend Developer",
    skills: ["React", "TypeScript", "Tailwind CSS", "Figma"],
    bio: "Passionate about building accessible and responsive user interfaces.",
    availability: "20 hrs/week",
    xp: 1250,    // High XP
    level: 5,    // High Level
    completedProjects: [
      {
        title: "Landing Page Optimization",
        program: "Level UP",
        skillsUsed: ["React", "Tailwind CSS"],
      },
      {
        title: "Portfolio Website Template",
        program: "Riipen Campus",
        skillsUsed: ["Figma", "React"],
      },
    ],
  },
  {
    id: "c2",
    name: "Sarah Chen",
    role: "Data Analyst",
    skills: ["Python", "SQL", "Data Analysis", "Pandas"],
    bio: "Turning complex data into actionable business insights.",
    availability: "15 hrs/week",
    xp: 450,     // Mid XP
    level: 2,
    completedProjects: [
      {
        title: "Analytics Dashboard Prototype",
        program: "FuturePath",
        skillsUsed: ["Python", "SQL"],
      },
    ],
  },
  {
    id: "c3",
    name: "Jordan Lee",
    role: "Full Stack Engineer",
    skills: ["Node.js", "React", "API Integration", "PostgreSQL"],
    bio: "Experienced in building scalable web applications from scratch.",
    availability: "30 hrs/week",
    xp: 2100,    // Very High XP
    level: 8,
    completedProjects: [
      {
        title: "Student Job Board Feature",
        program: "Riipen Campus",
        skillsUsed: ["React", "API Integration"],
      },
      {
        title: "QA Testing Pipeline",
        program: "Level UP",
        skillsUsed: ["Node.js", "QA Testing"],
      },
      {
        title: "API Documentation Refresh",
        program: "Level UP",
        skillsUsed: ["Technical Writing", "API Integration"],
      },
    ],
  },
];

export default function EmployerPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Extract all unique skills for the filter dropdown
  const allSkills = Array.from(
    new Set(MOCK_CANDIDATES.flatMap((c) => c.skills))
  ).sort();

  // Filter logic
  const filteredCandidates = MOCK_CANDIDATES.filter((candidate) => {
    const matchesSearch =
      candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.role.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSkill = selectedSkill
      ? candidate.skills.includes(selectedSkill)
      : true;

    return matchesSearch && matchesSkill;
  });

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <section>
        <BadgePill tone="info">Employer View</BadgePill>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Find Your Next Talent
        </h1>
        <p className="mt-2 text-lg text-zinc-400">
          Browse students based on proven track records, levels, and verified skills.
        </p>
      </section>

      {/* Search and Filter Section */}
      <Card className="p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <label
              htmlFor="search"
              className="mb-1.5 block text-sm font-medium text-zinc-300"
            >
              Search Candidates
            </label>
            <input
              type="text"
              id="search"
              placeholder="Search by name or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-midnight-700 bg-midnight-800 px-3 py-2 text-sm text-white outline-none focus:border-neon-teal focus:ring-1 focus:ring-neon-teal placeholder-zinc-600"
            />
          </div>
          <div className="w-full sm:w-1/3">
            <label
              htmlFor="skill-filter"
              className="mb-1.5 block text-sm font-medium text-zinc-300"
            >
              Filter by Skill
            </label>
            <select
              id="skill-filter"
              value={selectedSkill || ""}
              onChange={(e) => setSelectedSkill(e.target.value || null)}
              className="w-full rounded-lg border border-midnight-700 bg-midnight-800 px-3 py-2 text-sm text-white outline-none focus:border-neon-teal focus:ring-1 focus:ring-neon-teal"
            >
              <option value="">All Skills</option>
              {allSkills.map((skill) => (
                <option key={skill} value={skill}>
                  {skill}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Results Section */}
      <div className="grid gap-6">
        {filteredCandidates.length === 0 ? (
          <div className="text-center py-12 text-zinc-500">
            No candidates found matching your criteria.
          </div>
        ) : (
          filteredCandidates.map((candidate) => (
            <Card key={candidate.id} className="overflow-hidden">
              <div className="grid gap-6 p-6 md:grid-cols-[1fr_300px]">
                {/* Left Column: Profile Info */}
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <h2 className="text-xl font-bold text-white">
                          {candidate.name}
                        </h2>
                        {/* Level & XP Badge */}
                        <div className="flex items-center gap-1.5 rounded-full border border-neon-teal/30 bg-neon-teal/10 px-2.5 py-0.5">
                          <span className="text-xs font-bold text-neon-teal">
                            LVL {candidate.level}
                          </span>
                          <span className="h-3 w-px bg-neon-teal/30"></span>
                          <span className="text-[10px] font-medium text-neon-teal/80">
                            {candidate.xp} XP
                          </span>
                        </div>
                      </div>
                      <BadgePill tone="success">{candidate.availability}</BadgePill>
                    </div>
                    <p className="text-sm font-medium text-neon-teal mt-1">
                      {candidate.role}
                    </p>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {candidate.bio}
                  </p>

                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Top Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.map((skill) => (
                        <Tag key={skill}>{skill}</Tag>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Projects Done */}
                <div className="rounded-xl bg-midnight-800/50 p-4 border border-midnight-700">
                  <h3 className="mb-3 text-sm font-semibold text-white flex items-center gap-2">
                    <span>📂</span> Verified Projects ({candidate.completedProjects.length})
                  </h3>
                  <div className="space-y-3">
                    {candidate.completedProjects.map((project, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg bg-midnight-900 p-3 shadow-sm border border-midnight-800"
                      >
                        <p className="text-xs font-semibold text-zinc-200">
                          {project.title}
                        </p>
                        <p className="text-[10px] text-zinc-500">
                          Program: {project.program}
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {project.skillsUsed.map((s) => (
                            <span
                              key={s}
                              className="inline-block rounded-[3px] bg-midnight-800 px-1.5 py-0.5 text-[9px] font-medium text-zinc-400 border border-midnight-700"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="mt-4 w-full rounded-lg bg-neon-teal py-2 text-xs font-bold text-midnight-950 transition hover:bg-neon-teal/90 hover:shadow-[0_0_15px_rgba(61,245,198,0.4)]">
                    Contact Candidate
                  </button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}