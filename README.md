# PathPilot AI — Your Personal Career Companion

PathPilot AI is a full-stack, AI-powered Career Operating System designed for Class 10, Intermediate (Class 12), Undergraduate, Engineering, and Fresher students. It unifies career discovery, 10-stage personalized roadmaps, curated learning schedules, portfolio project builders, verified opportunity discovery, and a profile-aware AI Career Agent into one connected platform.

## Core Modules

1. **AI Career Discovery**: Interactive assessment analyzing academic level, stream, subjects, skills, hobbies, work style, and ambitions to generate top 3 career matches with "Why This Career?" reasoning, qualifications, and alternative options.
2. **Personalized 10-Stage Roadmap**: Individualized stages with durations, practical tasks, verified learning resources, and live milestone checkboxes that update Career Readiness Score and acquired skills.
3. **AI Learning Companion**: Skill-gap analysis, 7-day study schedule, learning streak tracking, and legitimate free external resources.
4. **AI Project Builder**: Beginner, Intermediate, and Advanced portfolio projects with problem statements, step-by-step checklists, status tracking, and GitHub suggestions.
5. **Opportunity Explorer**: Searchable, filterable, bookmarkable explorer for Hackathons, Buildathons, Internships, Coding Competitions, Scholarships, Workshops, and Fellowships.
6. **Personal AI Career Agent**: Context-aware mentor and Monday–Sunday weekly action planner grounded in the student's actual saved profile and progress.
7. **Interactive Demo Mode**: Ships with Rahul's preloaded demo profile (Intermediate / Class 12 → AI Engineer) so judges and visitors can test every workflow immediately in an incognito browser without registration.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Backend**: Node.js, Express, `@google/genai` (Gemini API server-side integration)
- **Persistence**: Server-side JSON store (`data/store.json`) synced with browser `localStorage`

## Local Setup & Running

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables (copy `.env.example` to `.env`):
   ```bash
   cp .env.example .env
   ```
   Set `GEMINI_API_KEY` in `.env` (kept strictly server-side; never exposed to the browser).

3. Run the development server (Express API + Vite on port 3000):
   ```bash
   npm run dev
   ```

4. Build and run in production:
   ```bash
   npm run build
   npm start
   ```

## Fallback Behavior

If `GEMINI_API_KEY` is unavailable or an upstream Gemini API request fails, PathPilot AI gracefully falls back to curated domain-aligned recommendations and clearly labels every response as either **Gemini AI** or **Curated Demo / Offline Fallback Content**.
