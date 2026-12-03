import React, { useState } from 'react';
import { ArrowRight, Bot, CheckCircle2, Circle, RefreshCw, Send } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { SourceNotice } from './SourceNotice';

export const AgentView: React.FC = () => {
  const {
    state,
    sendAgentMessage,
    toggleWeeklyAction,
    regenerateWeeklyPlan,
    setCurrentView,
    aiBusy,
    fallbackNotice,
  } = useCareer();

  const [input, setInput] = useState('');

  if (!state) return null;

  const suggestedQuestions = [
    `What should I focus on this week to progress toward ${state.profile.targetCareer}?`,
    'Which skills am I missing right now and how should I learn them?',
    'Review my current roadmap progress and recommend my next project step.',
    'Explain how Linear Algebra connects to Machine Learning simply.',
  ];

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || aiBusy.agent) return;
    const msg = input;
    setInput('');
    await sendAgentMessage(msg);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-indigo-300">
          Connected to {state.profile.name}&apos;s Saved Profile, Roadmap &amp; Projects
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Personal AI Career Agent
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Conversational Agent (7 cols) */}
        <section className="flex flex-col rounded-2xl border border-slate-800 bg-[#0D1429] lg:col-span-7">
          <div className="border-b border-slate-800 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Bot className="h-5 w-5 text-indigo-400" />
                <div>
                  <h2 className="font-display text-base font-semibold text-white">
                    Career Mentor Chat
                  </h2>
                  <p className="text-xs text-slate-400">
                    Context: {state.profile.educationLevel} · Target: {state.profile.targetCareer}
                  </p>
                </div>
              </div>
            </div>
            {fallbackNotice.agent && (
              <p className="mt-2 text-xs text-amber-300">
                Offline fallback active: {fallbackNotice.agent}
              </p>
            )}
          </div>

          {/* Chat Thread */}
          <div className="flex-1 space-y-4 overflow-y-auto p-5 max-h-[460px] min-h-[340px]">
            {state.chatHistory.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-800 bg-[#080E1E] text-slate-200'
                  }`}
                >
                  {msg.content}
                  {msg.role === 'assistant' && msg.recommendedAction && (
                    <div className="mt-3 pt-2.5 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => setCurrentView(msg.recommendedAction!.view)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 hover:text-white transition-colors"
                      >
                        {msg.recommendedAction.label}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
                {msg.role === 'assistant' && msg.source && (
                  <span className="mt-1 px-1 text-[11px] text-slate-500">
                    {msg.source === 'ai' ? 'Gemini AI' : 'Offline Profile Guidance'}
                  </span>
                )}
              </div>
            ))}

            {aiBusy.agent && (
              <div className="flex items-start">
                <div className="rounded-2xl border border-slate-800 bg-[#080E1E] px-4 py-3 text-sm text-slate-400">
                  Analyzing your roadmap, skills, and goals...
                </div>
              </div>
            )}
          </div>

          {/* Suggested Prompts + Input */}
          <div className="border-t border-slate-800 p-4 space-y-3">
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={aiBusy.agent}
                  onClick={() => sendAgentMessage(q)}
                  className="rounded-lg border border-slate-700/80 bg-[#090F21] px-3 py-1.5 text-left text-xs text-slate-300 hover:border-indigo-500/50 hover:text-white transition-colors disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask anything about becoming an ${state.profile.targetCareer}...`}
                className="flex-1 rounded-lg border border-slate-700 bg-[#080D1C] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={aiBusy.agent || !input.trim()}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Send className="h-4 w-4" />
                Send
              </button>
            </form>
          </div>
        </section>

        {/* Weekly Action Plan (5 cols) */}
        <section className="space-y-4 lg:col-span-5">
          <SourceNotice
            source={state.dataSources.weeklyPlan}
            fallbackReason={fallbackNotice.weeklyPlan}
            onRetry={regenerateWeeklyPlan}
            retryLabel="Generate Weekly Plan"
            busy={aiBusy.weeklyPlan}
          />

          <div className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Monday–Sunday Action Plan
                </h2>
                <p className="text-xs text-slate-400">
                  Synced with your active projects and milestones
                </p>
              </div>
              <button
                type="button"
                onClick={regenerateWeeklyPlan}
                disabled={aiBusy.weeklyPlan}
                aria-label="Regenerate weekly action plan"
                className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:border-indigo-400 hover:text-white transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 ${aiBusy.weeklyPlan ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              {state.weeklyActionPlan.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleWeeklyAction(item.id)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    item.completed
                      ? 'border-emerald-500/25 bg-emerald-950/15'
                      : 'border-slate-800 bg-[#090F21] hover:border-slate-700'
                  }`}
                >
                  {item.completed ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 text-slate-500 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-indigo-300">
                      {item.day.toUpperCase()} · {item.category}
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
          </div>
        </section>
      </div>
    </div>
  );
};
