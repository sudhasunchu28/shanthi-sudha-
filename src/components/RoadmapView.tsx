import React, { useMemo } from 'react';
import { CheckCircle2, Circle, ExternalLink, Clock } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { computeDerivedMetrics } from '../utils/careerMetrics';
import { SourceNotice } from './SourceNotice';

export const RoadmapView: React.FC = () => {
  const {
    state,
    toggleRoadmapMilestone,
    regenerateRoadmap,
    aiBusy,
    fallbackNotice,
    setCurrentView,
  } = useCareer();

  const metrics = useMemo(() => (state ? computeDerivedMetrics(state) : null), [state]);

  if (!state || !metrics) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-indigo-300">
            Tailored for {state.profile.educationLevel} · {state.profile.name}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Personalized {state.profile.targetCareer} Roadmap
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setCurrentView('discover')}
          className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 hover:border-indigo-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          Change Target Career
        </button>
      </div>

      {/* Live Progress Bar */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-400">Overall Milestone Completion</p>
            <p className="mt-1 font-mono-num text-2xl font-bold text-white">
              {metrics.roadmapCompletionPct}%{' '}
              <span className="text-sm font-normal text-slate-400">
                ({metrics.completedMilestones} of {metrics.totalMilestones} stages done)
              </span>
            </p>
          </div>
          <p className="text-xs text-slate-400">
            Click any stage checkbox to update your Career Readiness Score and acquired skills.
          </p>
        </div>
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-300"
            style={{ width: `${metrics.roadmapCompletionPct}%` }}
          />
        </div>
      </section>

      <SourceNotice
        source={state.dataSources.roadmap}
        fallbackReason={fallbackNotice.roadmap}
        onRetry={regenerateRoadmap}
        retryLabel="Regenerate Roadmap with AI"
        busy={aiBusy.roadmap}
      />

      {/* 10-Stage Milestone Timeline */}
      <div className="space-y-4">
        {state.roadmap.map((stage) => (
          <article
            key={stage.id}
            className={`rounded-2xl border p-6 transition-colors ${
              stage.completed
                ? 'border-emerald-500/30 bg-[#0B1726]'
                : 'border-slate-800 bg-[#0D1429]'
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <button
                  type="button"
                  onClick={() => toggleRoadmapMilestone(stage.id)}
                  aria-label={
                    stage.completed
                      ? `Mark Stage ${stage.stageNumber} incomplete`
                      : `Mark Stage ${stage.stageNumber} completed`
                  }
                  className="mt-0.5 rounded-lg p-1 text-slate-300 hover:bg-slate-800 transition-colors shrink-0"
                >
                  {stage.completed ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                  ) : (
                    <Circle className="h-6 w-6 text-slate-500 hover:text-indigo-400" />
                  )}
                </button>

                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono-num font-semibold text-indigo-300">
                      Stage {String(stage.stageNumber).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono-num">
                      <Clock className="h-3 w-3" />
                      {stage.estimatedDuration}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={stage.completed ? 'text-emerald-400 font-medium' : 'text-slate-400'}>
                      {stage.completed ? 'Completed' : 'In Queue'}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-semibold text-white">
                    {stage.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {stage.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleRoadmapMilestone(stage.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  stage.completed
                    ? 'border border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                    : 'border border-slate-700 bg-slate-900 text-slate-200 hover:border-indigo-400 hover:text-white'
                }`}
              >
                {stage.completed ? 'Completed' : 'Mark Completed'}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 border-t border-slate-800/80 pt-4 md:grid-cols-3">
              <div>
                <p className="text-xs font-semibold text-slate-300">Skills Required</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {stage.skillsRequired.join(' · ')}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-300">Practical Tasks</p>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-400">
                  {stage.practicalTasks.map((task) => (
                    <li key={task}>• {task}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-300">Verified Resources</p>
                <div className="mt-1.5 space-y-1.5">
                  {stage.recommendedResources.map((res) => (
                    <a
                      key={res.url + res.title}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:text-white transition-colors"
                    >
                      <span className="truncate">
                        {res.title} ({res.provider})
                      </span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
