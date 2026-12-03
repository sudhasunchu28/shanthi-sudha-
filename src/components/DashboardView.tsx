import React, { useMemo } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  Flame,
  FolderGit2,
  Map as MapIcon,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { computeDerivedMetrics } from '../utils/careerMetrics';

export const DashboardView: React.FC = () => {
  const {
    state,
    opportunities,
    setCurrentView,
    toggleWeeklyAction,
    regenerateWeeklyPlan,
    aiBusy,
  } = useCareer();

  const metrics = useMemo(() => (state ? computeDerivedMetrics(state) : null), [state]);

  if (!state || !metrics) return null;

  const { profile, roadmap, projects, weeklyActionPlan, aiNextRecommendation } = state;
  const nextMilestone = roadmap.find((m) => !m.completed);
  const activeProjects = projects.filter((p) => p.status !== 'Recommended').slice(0, 3);
  const bookmarkedOpps = opportunities.filter((o) =>
    profile.bookmarkedOpportunityIds.includes(o.id)
  );
  const displayOpps =
    bookmarkedOpps.length > 0 ? bookmarkedOpps.slice(0, 3) : opportunities.slice(0, 3);

  const continueTarget = nextMilestone ? 'roadmap' : 'opportunities';

  // SVG Radial Gauge math
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (metrics.readinessScore / 100) * circumference;

  return (
    <div className="space-y-8">
      {/* Personalized Welcome & Continue My Journey CTA */}
      <section className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0F1733] via-[#0B1226] to-[#0A1020] p-6 sm:p-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-indigo-300">
            {profile.educationLevel} · {profile.stream}
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome back, {profile.name}. Your path to {profile.targetCareer} is underway.
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            <span className="font-semibold text-indigo-300">AI Next Recommendation:</span>{' '}
            {aiNextRecommendation}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setCurrentView(continueTarget)}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/50 hover:from-indigo-500 hover:to-blue-500 transition-all whitespace-nowrap shrink-0"
          >
            Continue My Journey
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentView('agent')}
            className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-200 hover:border-indigo-500/40 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Ask AI Agent
          </button>
        </div>
      </section>

      {/* Top 4 KPI Strip (derived from real state) */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-[#0D1429] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Career Readiness Score</span>
            <Target className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="mt-3 font-mono-num text-3xl font-semibold text-white">
            {metrics.readinessScore}
            <span className="text-base font-normal text-slate-400">/100</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Derived from roadmap, skills, lessons &amp; projects
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0D1429] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Roadmap Completion</span>
            <MapIcon className="h-4 w-4 text-blue-400" />
          </div>
          <p className="mt-3 font-mono-num text-3xl font-semibold text-white">
            {metrics.roadmapCompletionPct}%
          </p>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-300"
              style={{ width: `${metrics.roadmapCompletionPct}%` }}
            />
          </div>
          <p className="mt-1.5 font-mono-num text-xs text-slate-400">
            {metrics.completedMilestones} of {metrics.totalMilestones} stages completed
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0D1429] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Learning Streak</span>
            <Flame className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-3 font-mono-num text-3xl font-semibold text-white">
            {profile.streakDays} <span className="text-base font-normal text-slate-400">days</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {metrics.completedLessons}/{metrics.totalLessons} core resources finished
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0D1429] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Skills Acquired</span>
            <Sparkles className="h-4 w-4 text-violet-400" />
          </div>
          <p className="mt-3 font-mono-num text-3xl font-semibold text-white">
            {metrics.acquiredSkillsCount}
          </p>
          <p className="mt-1 truncate text-xs text-slate-400">
            {profile.acquiredSkills.slice(0, 3).join(' · ') || 'Start Stage 1 to log skills'}
          </p>
        </div>
      </section>

      {/* Main 2-Column Analytical & Execution Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Readiness Breakdown + Active Projects (7 cols) */}
        <div className="space-y-6 lg:col-span-7">
          {/* Interactive Readiness Breakdown Chart */}
          <section className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Readiness Score Breakdown
                </h2>
                <p className="text-xs text-slate-400">
                  Target Goal: {profile.targetCareer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentView('discover')}
                className="text-xs font-medium text-indigo-300 hover:text-white transition-colors"
              >
                Review Career Fit
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <div className="flex flex-col items-center justify-center sm:col-span-4">
                <svg className="h-32 w-32 -rotate-90" viewBox="0 0 128 128" aria-hidden="true">
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="10"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke="url(#readinessGrad)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                  <defs>
                    <linearGradient id="readinessGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="-mt-[84px] mb-10 text-center">
                  <span className="font-mono-num text-2xl font-bold text-white">
                    {metrics.readinessScore}%
                  </span>
                </div>
              </div>

              <div className="space-y-3 sm:col-span-8">
                {metrics.breakdown.map((item) => {
                  const pct = Math.round((item.score / item.max) * 100);
                  return (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-300">{item.label}</span>
                        <span className="font-mono-num text-slate-400">
                          {item.score}/{item.max} pts
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Active Projects */}
          <section className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">Active Projects</h2>
                <p className="text-xs text-slate-400">
                  {metrics.activeProjectsCount} active · {metrics.completedProjectsCount} completed
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentView('projects')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:text-white transition-colors"
              >
                Open Project Builder
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {activeProjects.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-700 p-6 text-center">
                <FolderGit2 className="mx-auto h-7 w-7 text-slate-500" />
                <p className="mt-2 text-sm text-slate-300">No projects saved or started yet.</p>
                <button
                  type="button"
                  onClick={() => setCurrentView('projects')}
                  className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500"
                >
                  Pick a Starter Project
                </button>
              </div>
            ) : (
              <div className="mt-5 divide-y divide-slate-800/80">
                {activeProjects.map((proj) => {
                  const pct = Math.round(
                    ((proj.status === 'Completed' ? proj.steps.length : proj.completedSteps.length) /
                      Math.max(1, proj.steps.length)) *
                      100
                  );
                  return (
                    <div key={proj.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-white">{proj.title}</h3>
                        <span className="font-mono-num text-xs text-indigo-300">
                          {proj.difficulty} · {proj.status} · {pct}%
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                        {proj.problemStatement}
                      </p>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full rounded-full bg-blue-500 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Recommended Opportunities & Upcoming Deadlines */}
          <section className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Upcoming Deadlines &amp; Opportunities
                </h2>
                <p className="text-xs text-slate-400">
                  {bookmarkedOpps.length > 0
                    ? `${bookmarkedOpps.length} bookmarked by ${profile.name}`
                    : 'Recommended for your target career'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentView('opportunities')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:text-white transition-colors"
              >
                Explore All
                <Trophy className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-5 divide-y divide-slate-800/80">
              {displayOpps.map((opp) => (
                <div
                  key={opp.id}
                  className="flex flex-col justify-between gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{opp.name}</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {opp.category} · {opp.mode} · {opp.deadline} · {opp.sourceLabel}
                    </p>
                  </div>
                  <a
                    href={opp.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-indigo-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Visit Portal
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Weekly Action Plan & Skills Inventory (5 cols) */}
        <div className="space-y-6 lg:col-span-5">
          <section className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Weekly Action Plan
                </h2>
                <p className="font-mono-num text-xs text-slate-400">
                  {metrics.weeklyActionsCompleted}/{metrics.weeklyActionsTotal} days checked
                </p>
              </div>
              <button
                type="button"
                onClick={regenerateWeeklyPlan}
                disabled={aiBusy.weeklyPlan}
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-indigo-500/50 hover:text-white transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                {aiBusy.weeklyPlan ? 'Refreshing...' : 'Refresh Plan'}
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              {weeklyActionPlan.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleWeeklyAction(item.id)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    item.completed
                      ? 'border-emerald-500/25 bg-emerald-950/15'
                      : 'border-slate-800 bg-[#0A1021] hover:border-slate-700'
                  }`}
                >
                  {item.completed ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 text-slate-500 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-indigo-300">
                      {item.day} · {item.category}
                    </p>
                    <p
                      className={`mt-0.5 text-sm font-medium ${
                        item.completed ? 'line-through text-slate-400' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">{item.detail}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-lg font-semibold text-white">
                Skills Acquired vs. Missing
              </h2>
              <button
                type="button"
                onClick={() => setCurrentView('learn')}
                className="text-xs font-medium text-indigo-300 hover:text-white transition-colors"
              >
                Upskill Now
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-medium text-emerald-400">
                  Acquired Skills ({profile.acquiredSkills.length})
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {profile.acquiredSkills.join(' · ') || 'None logged yet'}
                </p>
              </div>
              <div className="border-t border-slate-800 pt-4">
                <p className="text-xs font-medium text-amber-300">
                  Priority Skill Gaps ({state.missingSkills.length})
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {state.missingSkills.join(' · ') || 'All core target skills covered'}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
