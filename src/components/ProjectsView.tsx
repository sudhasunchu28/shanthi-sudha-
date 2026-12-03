import React, { useState } from 'react';
import { Bookmark, CheckCircle2, Circle, FolderGit2, GitBranch } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import type { ProjectIdea } from '../types/career';
import { SourceNotice } from './SourceNotice';

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'] as const;

export const ProjectsView: React.FC = () => {
  const {
    state,
    updateProjectStatus,
    toggleProjectStep,
    regenerateProjects,
    aiBusy,
    fallbackNotice,
  } = useCareer();

  const [difficultyFilter, setDifficultyFilter] =
    useState<(typeof DIFFICULTIES)[number]>('All');
  const [savedOnly, setSavedOnly] = useState(false);

  if (!state) return null;

  const filteredProjects = state.projects.filter((p) => {
    const matchesDiff = difficultyFilter === 'All' || p.difficulty === difficultyFilter;
    const matchesSaved = !savedOnly || p.status !== 'Recommended';
    return matchesDiff && matchesSaved;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-indigo-300">
            Tailored for {state.profile.targetCareer} · {state.profile.educationLevel}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            AI Project Builder
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1122] p-1">
            {DIFFICULTIES.map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficultyFilter(diff)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  difficultyFilter === diff
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              savedOnly
                ? 'border-indigo-500/50 bg-indigo-600/20 text-indigo-200'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Saved &amp; Active Only
          </button>
        </div>
      </div>

      <SourceNotice
        source={state.dataSources.projects}
        fallbackReason={fallbackNotice.projects}
        onRetry={regenerateProjects}
        retryLabel="Generate New Projects with AI"
        busy={aiBusy.projects}
      />

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center">
          <FolderGit2 className="mx-auto h-9 w-9 text-slate-500" />
          <p className="mt-3 text-base font-semibold text-white">No matching projects found</p>
          <p className="mt-1 text-sm text-slate-400">
            Adjust the difficulty filter or clear &ldquo;Saved &amp; Active Only&rdquo; to view all recommendations.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredProjects.map((project) => {
            const totalSteps = project.steps.length || 1;
            const doneCount =
              project.status === 'Completed' ? totalSteps : project.completedSteps.length;
            const pct = Math.round((doneCount / totalSteps) * 100);

            return (
              <article
                key={project.id}
                className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <p className="font-mono-num text-xs text-indigo-300">
                      {project.difficulty} · {project.status} · {pct}% Complete
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-white">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 text-xs text-slate-400">
                      Stack: {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {(['Recommended', 'Saved', 'In Progress', 'Completed'] as ProjectIdea['status'][]).map(
                      (statusOpt) => (
                        <button
                          key={statusOpt}
                          type="button"
                          onClick={() => updateProjectStatus(project.id, statusOpt)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                            project.status === statusOpt
                              ? 'bg-indigo-600 text-white'
                              : 'border border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
                          }`}
                        >
                          {statusOpt}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-5">
                    <div>
                      <p className="text-xs font-semibold text-slate-300">Problem Statement</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        {project.problemStatement}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-300">Project Overview</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">
                        {project.description}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-300">Expected Outcome</p>
                      <p className="mt-1 text-sm leading-relaxed text-emerald-300/90">
                        {project.expectedOutcome}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 lg:col-span-7">
                    <div>
                      <p className="text-xs font-semibold text-slate-300">
                        Step-by-Step Development Plan (Click steps as you build)
                      </p>
                      <div className="mt-2 space-y-2">
                        {project.steps.map((step, idx) => {
                          const checked =
                            project.status === 'Completed' ||
                            project.completedSteps.includes(idx);
                          return (
                            <button
                              key={step}
                              type="button"
                              onClick={() => toggleProjectStep(project.id, idx)}
                              className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                                checked
                                  ? 'border-emerald-500/25 bg-emerald-950/15'
                                  : 'border-slate-800 bg-[#090F21] hover:border-slate-700'
                              }`}
                            >
                              {checked ? (
                                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" />
                              ) : (
                                <Circle className="mt-0.5 h-4 w-4 text-slate-500 shrink-0" />
                              )}
                              <span
                                className={`text-xs leading-relaxed ${
                                  checked ? 'text-slate-400 line-through' : 'text-slate-200'
                                }`}
                              >
                                <strong className="font-mono-num text-indigo-300">
                                  0{idx + 1}.
                                </strong>{' '}
                                {step}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="border-t border-slate-800/80 pt-3">
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                        <GitBranch className="h-3.5 w-3.5 text-indigo-400" />
                        GitHub Portfolio Suggestions
                      </p>
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-400">
                        {project.githubSuggestions.map((tip) => (
                          <li key={tip}>• {tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
