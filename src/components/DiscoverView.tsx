import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, HelpCircle, Sparkles } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import type { AssessmentInput, EducationLevel } from '../types/career';
import { SourceNotice } from './SourceNotice';

const EDUCATION_LEVELS: EducationLevel[] = [
  'Class 10',
  'Intermediate / Class 12',
  'Undergraduate',
  'Engineering',
  'Fresher',
];

const WORK_STYLES = [
  'Research & Deep Problem Solving',
  'Building Products & Engineering',
  'Data Analysis & Pattern Finding',
  'Design & Creative Systems',
  'Leadership & Strategy',
];

function splitCommaList(val: string): string[] {
  return val
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export const DiscoverView: React.FC = () => {
  const {
    state,
    aiBusy,
    fallbackNotice,
    runCareerAssessment,
    selectTargetCareer,
  } = useCareer();

  const [name, setName] = useState(state?.profile.name || 'Rahul');
  const [educationLevel, setEducationLevel] = useState<EducationLevel>(
    state?.profile.educationLevel || 'Intermediate / Class 12'
  );
  const [stream, setStream] = useState(
    state?.profile.stream || 'MPC (Mathematics, Physics, Chemistry)'
  );
  const [subjectsText, setSubjectsText] = useState(
    state?.profile.favouriteSubjects.join(', ') || 'Mathematics, Computer Science, Physics'
  );
  const [interestsText, setInterestsText] = useState(
    state?.profile.interests.join(', ') || 'Technology, Mathematics, Problem-Solving'
  );
  const [skillsText, setSkillsText] = useState(
    state?.profile.strongestSkills.join(', ') || 'Analytical Thinking, Python Basics, Logical Reasoning'
  );
  const [hobbiesText, setHobbiesText] = useState(
    state?.profile.hobbies.join(', ') || 'Chess, Logic Puzzles, Exploring Tech'
  );
  const [workStyle, setWorkStyle] = useState(
    state?.profile.workStyle || 'Research & Deep Problem Solving'
  );
  const [ambition, setAmbition] = useState(state?.profile.ambition || 'AI Engineer');
  const [exploreText, setExploreText] = useState(
    state?.profile.exploreAreas.join(', ') || 'Machine Learning, LLM Applications, Competitive Coding'
  );

  const [expandedWhyId, setExpandedWhyId] = useState<string | null>(
    state?.careerRecommendations[0]?.id || null
  );
  const [formError, setFormError] = useState<string | null>(null);

  if (!state) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const subjects = splitCommaList(subjectsText);
    const interests = splitCommaList(interestsText);
    if (subjects.length === 0 || interests.length === 0) {
      setFormError('Please enter at least one favorite subject and one personal interest.');
      return;
    }
    setFormError(null);

    const payload: AssessmentInput = {
      name: name.trim() || 'Student',
      educationLevel,
      stream: stream.trim() || 'General',
      favouriteSubjects: subjects,
      interests,
      strongestSkills: splitCommaList(skillsText),
      hobbies: splitCommaList(hobbiesText),
      workStyle,
      ambition: ambition.trim() || 'Explore high-growth careers',
      exploreAreas: splitCommaList(exploreText),
    };

    await runCareerAssessment(payload);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          AI Career Discovery Assessment
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Share your academic stage, favorite subjects, skills, and ambitions. Gemini AI analyzes
          your profile to recommend your top 3 best-fit careers with clear reasoning.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Assessment Form (5 cols) */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-slate-800 bg-[#0D1429] p-6 lg:col-span-5"
        >
          <h2 className="font-display text-lg font-semibold text-white">Student Profile Inputs</h2>

          {formError && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/30 px-3.5 py-2.5 text-xs text-red-200">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="assess-name" className="block text-xs font-medium text-slate-300">
                Student Name
              </label>
              <input
                id="assess-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                placeholder="e.g., Rahul"
              />
            </div>

            <div>
              <label htmlFor="assess-edu" className="block text-xs font-medium text-slate-300">
                Current Education Level
              </label>
              <select
                id="assess-edu"
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              >
                {EDUCATION_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="assess-stream" className="block text-xs font-medium text-slate-300">
              Academic Stream / Degree
            </label>
            <input
              id="assess-stream"
              type="text"
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              placeholder="e.g., MPC, BiPC, Commerce, B.Tech CSE"
            />
          </div>

          <div>
            <label htmlFor="assess-subjects" className="block text-xs font-medium text-slate-300">
              Favourite Subjects (comma separated)
            </label>
            <input
              id="assess-subjects"
              type="text"
              value={subjectsText}
              onChange={(e) => setSubjectsText(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="assess-interests" className="block text-xs font-medium text-slate-300">
              Personal Interests (comma separated)
            </label>
            <input
              id="assess-interests"
              type="text"
              value={interestsText}
              onChange={(e) => setInterestsText(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="assess-skills" className="block text-xs font-medium text-slate-300">
              Strongest Skills (comma separated)
            </label>
            <input
              id="assess-skills"
              type="text"
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="assess-hobbies" className="block text-xs font-medium text-slate-300">
              Hobbies
            </label>
            <input
              id="assess-hobbies"
              type="text"
              value={hobbiesText}
              onChange={(e) => setHobbiesText(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="assess-workstyle" className="block text-xs font-medium text-slate-300">
              Preferred Work Style
            </label>
            <select
              id="assess-workstyle"
              value={workStyle}
              onChange={(e) => setWorkStyle(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            >
              {WORK_STYLES.map((ws) => (
                <option key={ws} value={ws}>
                  {ws}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="assess-ambition" className="block text-xs font-medium text-slate-300">
              Career Ambitions
            </label>
            <input
              id="assess-ambition"
              type="text"
              value={ambition}
              onChange={(e) => setAmbition(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              placeholder="e.g., AI Engineer, Product Designer, Quant Researcher"
            />
          </div>

          <div>
            <label htmlFor="assess-explore" className="block text-xs font-medium text-slate-300">
              Areas You Want to Explore
            </label>
            <input
              id="assess-explore"
              type="text"
              value={exploreText}
              onChange={(e) => setExploreText(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={aiBusy.discover}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white hover:from-indigo-500 hover:to-blue-500 transition-all disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {aiBusy.discover ? 'Analyzing Career Fit with Gemini AI...' : 'Analyze My Career Fit'}
          </button>
        </form>

        {/* Top 3 Career Recommendations (7 cols) */}
        <div className="space-y-5 lg:col-span-7">
          <SourceNotice
            source={state.dataSources.discovery}
            fallbackReason={fallbackNotice.discover}
            onRetry={() =>
              runCareerAssessment({
                name,
                educationLevel,
                stream,
                favouriteSubjects: splitCommaList(subjectsText),
                interests: splitCommaList(interestsText),
                strongestSkills: splitCommaList(skillsText),
                hobbies: splitCommaList(hobbiesText),
                workStyle,
                ambition,
                exploreAreas: splitCommaList(exploreText),
              })
            }
            retryLabel="Re-analyze with AI"
            busy={aiBusy.discover}
          />

          {state.careerRecommendations.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center">
              <Compass className="mx-auto h-10 w-10 text-indigo-400" />
              <p className="mt-3 text-base font-semibold text-white">
                Complete the assessment to see your Top 3 Career Paths
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Your recommendations will include qualifications, skills, and &ldquo;Why This Career?&rdquo; reasoning.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {state.careerRecommendations.map((career, idx) => {
                const isSelected =
                  state.profile.targetCareer.toLowerCase() === career.title.toLowerCase();
                const whyOpen = expandedWhyId === career.id;

                return (
                  <article
                    key={career.id}
                    className={`rounded-2xl border p-6 transition-colors ${
                      isSelected
                        ? 'border-indigo-500/60 bg-[#101936]'
                        : 'border-slate-800 bg-[#0D1429]'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="font-mono-num text-xs text-indigo-300">
                          0{idx + 1}. {career.matchScore}% Profile Match ·{' '}
                          {career.source === 'ai' ? 'AI Generated' : 'Curated Match'}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-white">
                          {career.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => selectTargetCareer(career.title)}
                        disabled={aiBusy.roadmap}
                        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-indigo-600 text-white hover:bg-indigo-500'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Active Target Career
                          </>
                        ) : (
                          <>
                            {aiBusy.roadmap ? 'Building Roadmap...' : 'Select & Build Roadmap'}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{career.summary}</p>

                    {/* Why This Career? */}
                    <div className="mt-4 border-t border-slate-800/80 pt-4">
                      <button
                        type="button"
                        onClick={() => setExpandedWhyId(whyOpen ? null : career.id)}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-300 hover:text-white transition-colors"
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                        Why This Career? {whyOpen ? '−' : '+'}
                      </button>
                      {whyOpen && (
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                          {career.whyThisCareer}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold text-slate-300">
                          Required Qualifications
                        </p>
                        <ul className="mt-1.5 space-y-1 text-xs text-slate-400">
                          {career.requiredQualifications.map((q) => (
                            <li key={q}>• {q}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-300">
                          Essential Technical &amp; Soft Skills
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                          <span className="text-slate-200">Technical:</span>{' '}
                          {career.technicalSkills.join(' · ')}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          <span className="text-slate-200">Soft:</span>{' '}
                          {career.softSkills.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                      <span>
                        <strong className="text-slate-300">Future Growth:</strong>{' '}
                        {career.futurePossibilities.join(' · ')}
                      </span>
                      <span>
                        <strong className="text-slate-300">Alternatives:</strong>{' '}
                        {career.alternativeOptions.join(' · ')}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
