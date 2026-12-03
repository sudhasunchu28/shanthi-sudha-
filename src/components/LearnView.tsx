import React, { useMemo, useState } from 'react';
import { CheckCircle2, Circle, ExternalLink, Flame, BookOpen } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { computeDerivedMetrics } from '../utils/careerMetrics';
import { SourceNotice } from './SourceNotice';

const RESOURCE_TYPES = [
  'All',
  'Course',
  'Video',
  'Documentation',
  'Practice',
  'Certification',
  'Exercise',
] as const;

export const LearnView: React.FC = () => {
  const {
    state,
    toggleLearningResource,
    toggleScheduleDay,
    regenerateLearningPlan,
    aiBusy,
    fallbackNotice,
  } = useCareer();

  const [typeFilter, setTypeFilter] = useState<(typeof RESOURCE_TYPES)[number]>('All');

  const metrics = useMemo(() => (state ? computeDerivedMetrics(state) : null), [state]);

  if (!state || !metrics) return null;

  const filteredResources =
    typeFilter === 'All'
      ? state.learningResources
      : state.learningResources.filter((r) => r.type === typeFilter);

  const nextLesson = state.learningResources.find((r) => !r.completed);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-indigo-300">
            Target Career: {state.profile.targetCareer}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            AI Learning Companion
          </h1>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <span className="inline-flex items-center gap-1.5 font-mono-num text-amber-300">
            <Flame className="h-4 w-4" />
            {state.profile.streakDays}-day streak
          </span>
          <span className="font-mono-num text-slate-300">
            {metrics.completedLessons}/{metrics.totalLessons} completed
          </span>
        </div>
      </div>

      <SourceNotice
        source={state.dataSources.learning}
        fallbackReason={fallbackNotice.learning}
        onRetry={regenerateLearningPlan}
        retryLabel="Refresh Learning Plan with AI"
        busy={aiBusy.learning}
      />

      {/* Recommended Next Lesson + Skill Gap Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6 lg:col-span-7">
          <p className="text-xs font-medium text-indigo-300">Recommended Next Lesson</p>
          {nextLesson ? (
            <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  {nextLesson.title}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  {nextLesson.provider} · {nextLesson.type} · {nextLesson.duration} · Target:{' '}
                  {nextLesson.skillTarget}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={nextLesson.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors whitespace-nowrap"
                >
                  Open Resource
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => toggleLearningResource(nextLesson.id)}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:border-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
                >
                  Mark Done
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-2 text-sm text-emerald-300">
              You have completed all recommended lessons in this queue! Refresh with Gemini AI for
              next-tier resources.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6 lg:col-span-5">
          <p className="text-xs font-medium text-amber-300">Identified Missing Skills</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">
            {state.missingSkills.length > 0
              ? state.missingSkills.join(' · ')
              : 'No critical skill gaps remaining for this stage.'}
          </p>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Resource Mastery</span>
              <span className="font-mono-num">{metrics.learningCompletionPct}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all"
                style={{ width: `${metrics.learningCompletionPct}%` }}
              />
            </div>
          </div>
        </section>
      </div>

      {/* Main Split: Verified Resources + Weekly Study Schedule */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-white">
              Verified Courses, Docs &amp; Practice
            </h2>
            <div className="flex flex-wrap gap-1 rounded-lg bg-[#0B1122] p-1 border border-slate-800">
              {RESOURCE_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTypeFilter(type)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    typeFilter === type
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredResources.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center">
                <BookOpen className="mx-auto h-7 w-7 text-slate-500" />
                <p className="mt-2 text-sm text-slate-300">
                  No resources match the &ldquo;{typeFilter}&rdquo; filter.
                </p>
              </div>
            ) : (
              filteredResources.map((res) => (
                <div
                  key={res.id}
                  className={`flex flex-col justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center ${
                    res.completed
                      ? 'border-emerald-500/25 bg-emerald-950/10'
                      : 'border-slate-800 bg-[#0D1429]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleLearningResource(res.id)}
                      aria-label={`Toggle ${res.title} completion`}
                      className="mt-0.5 text-slate-400 hover:text-indigo-400 shrink-0"
                    >
                      {res.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                    <div>
                      <h3
                        className={`text-sm font-semibold ${
                          res.completed ? 'text-slate-400 line-through' : 'text-white'
                        }`}
                      >
                        {res.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {res.provider} · {res.type} · {res.level} · {res.duration} · Skill:{' '}
                        {res.skillTarget}
                      </p>
                    </div>
                  </div>

                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-indigo-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Launch
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))
            )}
          </div>
        </section>

        {/* 7-Day Weekly Study Schedule */}
        <section className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-semibold text-white">7-Day Study Schedule</h2>
          <p className="mt-1 text-xs text-slate-400">
            Click a day to log your daily study completion and build your streak.
          </p>

          <div className="mt-5 space-y-2.5">
            {state.weeklySchedule.map((day) => (
              <button
                key={day.day}
                type="button"
                onClick={() => toggleScheduleDay(day.day)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                  day.completed
                    ? 'border-emerald-500/25 bg-emerald-950/15'
                    : 'border-slate-800 bg-[#090F21] hover:border-slate-700'
                }`}
              >
                {day.completed ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 text-slate-500 shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="font-mono-num text-xs font-semibold text-indigo-300">
                    {day.day} · {day.duration} · {day.focus}
                  </p>
                  <p
                    className={`mt-1 text-sm ${
                      day.completed ? 'text-slate-400 line-through' : 'text-slate-200'
                    }`}
                  >
                    {day.task}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
