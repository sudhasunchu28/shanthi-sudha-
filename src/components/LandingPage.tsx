import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Map,
  BookOpen,
  FolderGit2,
  Trophy,
  Bot,
  CheckCircle2,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import type { AppView } from '../types/career';

export const LandingPage: React.FC = () => {
  const { setCurrentView, state } = useCareer();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const openWorkspace = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#070B19] text-slate-100">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070B19]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single clean brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            PathPilot AI
          </a>

          {/* Zone 2: 4 single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#how-it-works"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#core-modules"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Core Modules
            </a>
            <a
              href="#student-journey"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Student Journey
            </a>
            <button
              type="button"
              onClick={() => openWorkspace('opportunities')}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Opportunities
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openWorkspace('dashboard')}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white hover:from-indigo-500 hover:to-blue-500 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              Open Career OS
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-slate-800/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-600/20 via-blue-500/10 to-violet-600/15 blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-indigo-300">
              AI Career Operating System for Students &amp; Freshers
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Your Future Doesn&apos;t Need Guesswork.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Discover your potential. Build your skills. Find opportunities. Let AI guide every
              step of your career journey — from Class 10 and Intermediate through engineering,
              projects, hackathons, and your first internship.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openWorkspace('discover')}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/50 hover:from-indigo-500 hover:to-blue-500 transition-all whitespace-nowrap shrink-0"
              >
                Start My Career Journey
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Explore How It Works
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-800/80 pt-6 text-xs text-slate-400">
              <span>Built for Class 10 · Intermediate · Undergraduate · Freshers</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => openWorkspace('dashboard')}
                className="font-medium text-indigo-300 hover:text-indigo-200 underline underline-offset-4"
              >
                Explore {state?.profile.name || 'Rahul'}&apos;s Live Demo Workspace
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-slate-800 bg-[#0E152B]">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_career_workspace_1796287998850.jpg"
                  alt="Student analyzing personalized career trajectory and skill roadmap on a modern campus desk"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#131C3A] to-[#1E1B4B] p-8 text-center">
                  <Compass className="h-12 w-12 text-indigo-400" />
                  <p className="mt-4 font-display text-xl font-semibold text-white">
                    PathPilot AI Career Workspace
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-slate-300">
                    Unified career discovery, 10-stage roadmaps, learning schedules, and projects.
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B19]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <p className="text-xs font-medium text-indigo-300">Active Sample Student Track</p>
                  <p className="mt-0.5 font-display text-lg font-semibold text-white">
                    Rahul · Intermediate (Class 12) → AI Engineer
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openWorkspace('dashboard')}
                  className="rounded-lg border border-indigo-400/40 bg-[#0B1121]/90 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600 transition-colors whitespace-nowrap shrink-0"
                >
                  Inspect Live Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-b border-slate-800/70 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              How PathPilot AI turns career confusion into weekly execution
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Instead of scattering bookmarks across five websites, every module reads and updates
              the same persistent student career graph.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: '01.',
                title: 'Discover Your Fit',
                body: 'Complete a guided assessment covering your education stage, favorite subjects, hobbies, and work style to uncover your top 3 careers.',
                view: 'discover' as AppView,
                cta: 'Take Assessment',
              },
              {
                num: '02.',
                title: 'Follow a 10-Stage Roadmap',
                body: 'Generate an ordered career roadmap tailored to your academic level, complete with durations, verified resources, and milestone tracking.',
                view: 'roadmap' as AppView,
                cta: 'View Roadmap',
              },
              {
                num: '03.',
                title: 'Learn & Build Proof-of-Work',
                body: 'Bridge missing skills with a 7-day study schedule and build beginner-to-advanced GitHub projects with step-by-step plans.',
                view: 'projects' as AppView,
                cta: 'Explore Projects',
              },
              {
                num: '04.',
                title: 'Unlock Real Opportunities',
                body: 'Match with hackathons, fellowships, internships, and scholarships while your Personal AI Career Agent plans each week.',
                view: 'agent' as AppView,
                cta: 'Talk to AI Agent',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1429] p-6 hover:border-indigo-500/40 transition-colors"
              >
                <div>
                  <span className="font-mono-num text-sm font-semibold text-indigo-400">
                    {step.num}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{step.body}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openWorkspace(step.view)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 hover:text-white transition-colors"
                >
                  {step.cta}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Modules Bento Grid */}
      <section id="core-modules" className="border-b border-slate-800/70 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Six interconnected modules inside one Career OS
              </h2>
              <p className="mt-3 text-base text-slate-400">
                Every milestone checked off updates your Readiness Score, skill inventory, and AI
                mentor recommendations in real time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openWorkspace('dashboard')}
              className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 hover:border-indigo-500/50 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Launch Full Workspace
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'AI Career Discovery',
                subtitle: 'Why This Career? reasoning engine',
                desc: 'Matches academic stream, interests, and ambitions against top career tracks with required qualifications and alternative paths.',
                view: 'discover' as AppView,
                span: 'lg:col-span-2',
              },
              {
                icon: Map,
                title: 'Personalized 10-Stage Roadmap',
                subtitle: 'Live milestone completion tracking',
                desc: 'Step-by-step progression from foundational programming or domain basics all the way to internships and entry-level roles.',
                view: 'roadmap' as AppView,
                span: '',
              },
              {
                icon: BookOpen,
                title: 'AI Learning Companion',
                subtitle: 'Skill-gap analysis & 7-day schedule',
                desc: 'Curates legitimate courses, documentation, and coding drills with streak tracking and missing-skill indicators.',
                view: 'learn' as AppView,
                span: '',
              },
              {
                icon: FolderGit2,
                title: 'AI Project Builder',
                subtitle: 'Beginner · Intermediate · Advanced',
                desc: 'Generates portfolio-ready projects with problem statements, step checklists, and GitHub README recommendations.',
                view: 'projects' as AppView,
                span: '',
              },
              {
                icon: Trophy,
                title: 'Opportunity Explorer',
                subtitle: 'Hackathons · Internships · Fellowships',
                desc: 'Searchable, bookmarkable directory of verified portals and clearly labeled sample roles with eligibility and mode filters.',
                view: 'opportunities' as AppView,
                span: '',
              },
              {
                icon: Bot,
                title: 'Personal AI Career Agent',
                subtitle: 'Context-aware mentor & weekly planner',
                desc: 'Reads your actual saved profile, completed stages, and projects to generate Monday–Sunday action plans and tailored Q&A.',
                view: 'agent' as AppView,
                span: 'lg:col-span-3',
              },
            ].map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1429] p-6 hover:border-indigo-500/40 transition-colors ${mod.span}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Icon className="h-5 w-5 text-indigo-400" />
                      <span className="text-xs text-slate-400">{mod.subtitle}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-white">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{mod.desc}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => openWorkspace(mod.view)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 hover:text-white transition-colors"
                    >
                      Open {mod.title}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Student Journey Demonstration */}
      <section id="student-journey" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0E1630] to-[#0A1022] p-8 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4">
                  <img
                    src="/src/assets/images/avatar_rahul_student_1796287998692.jpg"
                    alt="Rahul — Demo Student Profile"
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 rounded-xl object-cover border border-slate-700"
                  />
                  <div>
                    <p className="text-xs font-medium text-indigo-300">Live Interactive Demo Profile</p>
                    <h2 className="font-display text-2xl font-bold text-white">
                      Rahul&apos;s Career Journey
                    </h2>
                    <p className="text-xs text-slate-400">
                      Intermediate / Class 12 Completed · Target: AI Engineer
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  No account creation required. Explore how Rahul moves from Class 12 math &amp;
                  technology interests into a 10-stage AI Engineer roadmap, Python &amp; linear
                  algebra study schedule, beginner NLP project, and hackathon bookmarks.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openWorkspace('dashboard')}
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    Continue Rahul&apos;s Journey
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openWorkspace('discover')}
                    className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Customize Your Own Profile
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    {
                      step: '01. Assessment Complete',
                      detail: 'Math, CS & problem-solving matched to AI Engineer (95% fit).',
                      view: 'discover' as AppView,
                    },
                    {
                      step: '02. Stages 1 & 2 Checked',
                      detail: 'Programming fundamentals & Python/Math marked complete.',
                      view: 'roadmap' as AppView,
                    },
                    {
                      step: '03. Learning Streak Active',
                      detail: 'CS50 Python & Linear Algebra logged; DSA queued next.',
                      view: 'learn' as AppView,
                    },
                    {
                      step: '04. Beginner AI Project',
                      detail: 'Smart Study Notes Summarizer in progress (2/5 steps).',
                      view: 'projects' as AppView,
                    },
                    {
                      step: '05. Hackathons Bookmarked',
                      detail: 'Smart India Hackathon & Kaggle Competitions saved.',
                      view: 'opportunities' as AppView,
                    },
                    {
                      step: '06. Weekly AI Action Plan',
                      detail: 'Mon–Sun execution plan synced with AI Career Agent.',
                      view: 'agent' as AppView,
                    },
                  ].map((item) => (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => openWorkspace(item.view)}
                      className="flex items-start gap-3 rounded-xl border border-slate-800/90 bg-[#090F20] p-4 text-left hover:border-indigo-500/40 transition-colors"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-indigo-400 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-white">{item.step}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800/80 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 text-sm text-slate-400">
          <span className="font-display font-semibold text-white">PathPilot AI</span>
          <span>Personal Career Operating System · Built for Students &amp; Freshers</span>
          <button
            type="button"
            onClick={() => openWorkspace('dashboard')}
            className="text-indigo-300 hover:text-white transition-colors"
          >
            Enter Career Workspace
          </button>
        </div>
      </footer>
    </div>
  );
};
