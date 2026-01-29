# Riipen Compass

A polished prototype web app for students to discover work-integrated learning (WIL) projects, understand eligibility, and build a portfolio with gamified incentives.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 What This Prototype Demonstrates

**Riipen Compass** is a student-facing prototype built with:
- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** (modern mobile-first UI)
- **Local mock data** (no external backend)
- **LocalStorage-powered state** (persists across sessions)

### Core Features

1. **Onboarding Wizard** (`/onboarding`)
   - 2-3 step wizard collecting program field, skills, interests, availability, and goals
   - Generates a `StudentProfile` stored in state + localStorage
   - Shows profile completeness progress

2. **Project Dashboard** (`/dashboard`)
   - AI-style matching algorithm (rule-based, no real AI calls)
   - Scores projects by skill overlap, interest overlap, availability fit
   - Shows eligibility status (Eligible / Maybe / Not eligible) with human-readable reasons
   - Sorted by match score

3. **Project Detail Page** (`/project/[id]`)
   - Full project details with deliverables
   - Eligibility explanation section
   - Save project and mark as applied actions
   - Auto-creates portfolio entry draft when marked as applied

4. **Portfolio Builder** (`/portfolio`)
   - Lists portfolio entries (draft + completed)
   - Auto-generated drafts from applied projects
   - AI-style helper panel (offline, rule-based) suggests bullet points
   - Skills gained selection, artifacts/links fields

5. **Progress & Gamification** (`/progress`)
   - Profile completeness bar
   - Badges: Profile Started, First Save, First Application, Portfolio Builder
   - Career Score: computed from completeness + activity + portfolio depth
   - Next actions suggestions

### Matching Algorithm

The matching system scores projects based on:
- **+10 pts** per overlapping skill
- **+8 pts** per overlapping interest
- **+10-20 pts** for availability fit (hours/week)
- **+5 pts** if the project is paid
- **+10 pts** if strong eligibility fit
- **-20 pts** if eligibility is currently limited

### State Management

- Uses React Context API for global state
- Persists to localStorage automatically
- Profile, saved projects, applied projects, portfolio entries, and gamification state all persist

## 🎨 Design Highlights

- **Modern dark theme** with gradient accents (sky → indigo → violet)
- **Mobile-first responsive design**
- **Smooth animations and transitions**
- **Clean typography** using Geist Sans
- **Reusable UI components**: Card, BadgePill, ProgressBar, Tag, Stepper
- **Empty states** and helpful messaging throughout

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── onboarding/        # Onboarding wizard
│   ├── dashboard/         # Project matches dashboard
│   ├── project/[id]/      # Project detail page
│   ├── portfolio/         # Portfolio builder
│   └── progress/          # Progress & badges
├── components/
│   └── ui.tsx             # Reusable UI components
├── context/
│   └── AppStateContext.tsx # Global state management
├── data/
│   └── projects.ts        # Mock project data (~12 projects)
└── lib/
    └── matching.ts        # Matching algorithm & eligibility logic
```

## 🛠️ Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📝 Notes

- This is a **prototype** with mock data—no real backend or AI calls
- All state persists to localStorage (clearing browser data resets progress)
- The matching algorithm is rule-based, not ML/AI-powered
- Portfolio suggestions use template-based text generation

---

Built with ❤️ for students exploring work-integrated learning opportunities.
