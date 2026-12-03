import React, { useState } from 'react';
import { Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import type { EducationLevel } from '../types/career';

const EDUCATION_LEVELS: EducationLevel[] = [
  'Class 10',
  'Intermediate / Class 12',
  'Undergraduate',
  'Engineering',
  'Fresher',
];

export const ProfileView: React.FC = () => {
  const {
    state,
    updateProfile,
    addAcquiredSkill,
    removeAcquiredSkill,
    selectTargetCareer,
    resetDemoToRahul,
    aiBusy,
  } = useCareer();

  const [name, setName] = useState(state?.profile.name || '');
  const [educationLevel, setEducationLevel] = useState<EducationLevel>(
    state?.profile.educationLevel || 'Intermediate / Class 12'
  );
  const [stream, setStream] = useState(state?.profile.stream || '');
  const [targetCareer, setTargetCareer] = useState(state?.profile.targetCareer || '');
  const [newSkill, setNewSkill] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  if (!state) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const careerChanged =
      targetCareer.trim() &&
      targetCareer.trim().toLowerCase() !== state.profile.targetCareer.toLowerCase();

    updateProfile({
      name: name.trim() || state.profile.name,
      educationLevel,
      stream: stream.trim() || state.profile.stream,
      targetCareer: targetCareer.trim() || state.profile.targetCareer,
      ambition: targetCareer.trim() || state.profile.ambition,
    });

    if (careerChanged) {
      await selectTargetCareer(targetCareer.trim());
    } else {
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2500);
    }
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    addAcquiredSkill(newSkill);
    setNewSkill('');
  };

  const handleReset = async () => {
    await resetDemoToRahul();
    setName('Rahul');
    setEducationLevel('Intermediate / Class 12');
    setStream('MPC (Mathematics, Physics, Chemistry)');
    setTargetCareer('AI Engineer');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-indigo-300">
            Persistent Student Profile &amp; Demo Mode Controls
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            My Profile
          </h1>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 hover:border-indigo-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset to Rahul Demo Profile
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSaveProfile}
          className="space-y-5 rounded-2xl border border-slate-800 bg-[#0D1429] p-6 lg:col-span-7"
        >
          <div className="flex items-center gap-4 pb-4 border-b border-slate-800/80">
            <img
              src={state.profile.avatarUrl}
              alt={state.profile.name}
              referrerPolicy="no-referrer"
              className="h-16 w-16 rounded-xl object-cover border border-slate-700"
            />
            <div>
              <h2 className="font-display text-lg font-bold text-white">{state.profile.name}</h2>
              <p className="text-xs text-slate-400">
                {state.profile.educationLevel} · {state.profile.targetCareer}
              </p>
              <p className="mt-1 text-xs text-indigo-300">
                {state.profile.isDemoProfile
                  ? 'Active Hackathon Demo Profile (No Login Required)'
                  : 'Custom Student Profile'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-medium text-slate-300">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-edu" className="block text-xs font-medium text-slate-300">
                Academic Level
              </label>
              <select
                id="prof-edu"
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
            <label htmlFor="prof-stream" className="block text-xs font-medium text-slate-300">
              Academic Stream / Major
            </label>
            <input
              id="prof-stream"
              type="text"
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-target" className="block text-xs font-medium text-slate-300">
              Target Career Goal (updating this automatically refreshes your roadmap &amp; learning plan)
            </label>
            <input
              id="prof-target"
              type="text"
              value={targetCareer}
              onChange={(e) => setTargetCareer(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={aiBusy.roadmap}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {aiBusy.roadmap ? 'Updating Career Goal & Roadmap...' : 'Save Profile Changes'}
            </button>
            {savedToast && (
              <span className="text-xs font-medium text-emerald-400">
                Profile saved to workspace storage.
              </span>
            )}
          </div>
        </form>

        {/* Acquired Skills Manager */}
        <section className="rounded-2xl border border-slate-800 bg-[#0D1429] p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-semibold text-white">Acquired Skills Inventory</h2>
          <p className="mt-1 text-xs text-slate-400">
            Adding or removing skills updates your Career Readiness Score and skill-gap analysis.
          </p>

          <form onSubmit={handleAddSkill} className="mt-4 flex gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a learned skill (e.g., PyTorch)"
              className="flex-1 rounded-lg border border-slate-700 bg-[#080D1C] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </form>

          <div className="mt-5 divide-y divide-slate-800/80">
            {state.profile.acquiredSkills.length === 0 ? (
              <p className="py-4 text-xs text-slate-400">No skills recorded yet.</p>
            ) : (
              state.profile.acquiredSkills.map((skill) => (
                <div key={skill} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="text-slate-200">{skill}</span>
                  <button
                    type="button"
                    onClick={() => removeAcquiredSkill(skill)}
                    aria-label={`Remove ${skill}`}
                    className="rounded p-1 text-slate-500 hover:bg-slate-800 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
