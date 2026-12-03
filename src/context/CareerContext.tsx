import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  AppView,
  AssessmentInput,
  CareerOSState,
  ChatMessage,
  OpportunityItem,
  ProjectIdea,
  StudentProfile,
} from '../types/career';

interface CareerContextValue {
  state: CareerOSState | null;
  opportunities: OpportunityItem[];
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  loading: boolean;
  aiBusy: Record<string, boolean>;
  lastError: string | null;
  clearError: () => void;
  fallbackNotice: Record<string, string | null>;
  runCareerAssessment: (input: AssessmentInput) => Promise<void>;
  selectTargetCareer: (careerTitle: string) => Promise<void>;
  toggleRoadmapMilestone: (milestoneId: string) => void;
  regenerateRoadmap: () => Promise<void>;
  toggleLearningResource: (resourceId: string) => void;
  toggleScheduleDay: (day: string) => void;
  regenerateLearningPlan: () => Promise<void>;
  updateProjectStatus: (projectId: string, status: ProjectIdea['status']) => void;
  toggleProjectStep: (projectId: string, stepIndex: number) => void;
  regenerateProjects: () => Promise<void>;
  toggleOpportunityBookmark: (oppId: string) => void;
  toggleWeeklyAction: (actionId: string) => void;
  regenerateWeeklyPlan: () => Promise<void>;
  sendAgentMessage: (message: string) => Promise<void>;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  addAcquiredSkill: (skill: string) => void;
  removeAcquiredSkill: (skill: string) => void;
  resetDemoToRahul: () => Promise<void>;
}

const LOCAL_STORAGE_KEY = 'pathpilot_ai_career_os_v1';

const CareerContext = createContext<CareerContextValue | undefined>(undefined);

export const CareerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<CareerOSState | null>(null);
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>([]);
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [loading, setLoading] = useState<boolean>(true);
  const [aiBusy, setAiBusy] = useState<Record<string, boolean>>({});
  const [lastError, setLastError] = useState<string | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<Record<string, string | null>>({});

  const persistState = useCallback((next: CareerOSState) => {
    setState(next);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
    fetch(`/api/state/${encodeURIComponent(next.profile.id || 'rahul-demo')}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(next),
    }).catch(() => {
      // LocalStorage still retains state seamlessly
    });
  }, []);

  useEffect(() => {
    let active = true;
    async function bootstrap() {
      try {
        const [oppRes, serverStateRes] = await Promise.all([
          fetch('/api/opportunities'),
          fetch('/api/state/rahul-demo'),
        ]);

        if (oppRes.ok) {
          const oppData = await oppRes.json();
          if (active && Array.isArray(oppData.opportunities)) {
            setOpportunities(oppData.opportunities);
          }
        }

        const cachedRaw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw) as CareerOSState;
          if (parsed && parsed.profile && parsed.roadmap) {
            if (active) {
              setState(parsed);
              setLoading(false);
            }
            return;
          }
        }

        if (serverStateRes.ok) {
          const data = await serverStateRes.json();
          if (active && data.state) {
            setState(data.state);
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data.state));
          }
        }
      } catch (err) {
        if (active) {
          setLastError(err instanceof Error ? err.message : 'Failed to load Career OS workspace.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    bootstrap();
    return () => {
      active = false;
    };
  }, []);

  const setBusy = (key: string, val: boolean) =>
    setAiBusy((prev) => ({ ...prev, [key]: val }));

  const clearError = () => setLastError(null);

  const runCareerAssessment = async (input: AssessmentInput) => {
    if (!state) return;
    setBusy('discover', true);
    setLastError(null);
    try {
      const res = await fetch('/api/ai/discover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Career discovery failed.');

      const nextProfile: StudentProfile = {
        ...state.profile,
        name: input.name?.trim() || state.profile.name,
        educationLevel: input.educationLevel,
        stream: input.stream,
        favouriteSubjects: input.favouriteSubjects,
        interests: input.interests,
        strongestSkills: input.strongestSkills,
        hobbies: input.hobbies,
        workStyle: input.workStyle,
        ambition: input.ambition,
        exploreAreas: input.exploreAreas,
        isDemoProfile: (input.name?.trim() || state.profile.name) === 'Rahul',
      };

      const nextState: CareerOSState = {
        ...state,
        profile: nextProfile,
        assessmentCompleted: true,
        careerRecommendations: data.recommendations,
        dataSources: {
          ...state.dataSources,
          discovery: data.source === 'ai' ? 'ai' : 'fallback',
        },
      };

      setFallbackNotice((prev) => ({
        ...prev,
        discover: data.source === 'fallback' ? data.fallbackReason || 'Using curated fallback recommendations.' : null,
      }));
      persistState(nextState);
    } catch (err) {
      setLastError(err instanceof Error ? err.message : 'Unable to analyze assessment.');
    } finally {
      setBusy('discover', false);
    }
  };

  const selectTargetCareer = async (careerTitle: string) => {
    if (!state) return;
    setBusy('roadmap', true);
    setBusy('learning', true);
    setBusy('projects', true);
    setLastError(null);

    const updatedProfile: StudentProfile = {
      ...state.profile,
      targetCareer: careerTitle,
      ambition: careerTitle,
    };

    try {
      const [roadmapRes, learnRes, projRes] = await Promise.all([
        fetch('/api/ai/roadmap', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile: updatedProfile, targetCareer: careerTitle }),
        }),
        fetch('/api/ai/learning', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile: updatedProfile }),
        }),
        fetch('/api/ai/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile: updatedProfile }),
        }),
      ]);

      const [roadmapData, learnData, projData] = await Promise.all([
        roadmapRes.json(),
        learnRes.json(),
        projRes.json(),
      ]);

      const nextRoadmap = roadmapData.roadmap || state.roadmap;
      const nextProjects = projData.projects || state.projects;

      const weeklyRes = await fetch('/api/ai/weekly-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: updatedProfile,
          roadmap: nextRoadmap,
          projects: nextProjects,
        }),
      });
      const weeklyData = await weeklyRes.json();

      setFallbackNotice((prev) => ({
        ...prev,
        roadmap: roadmapData.source === 'fallback' ? roadmapData.fallbackReason : null,
        learning: learnData.source === 'fallback' ? learnData.fallbackReason : null,
        projects: projData.source === 'fallback' ? projData.fallbackReason : null,
        weeklyPlan: weeklyData.source === 'fallback' ? weeklyData.fallbackReason : null,
      }));

      const nextState: CareerOSState = {
        ...state,
        profile: updatedProfile,
        roadmap: nextRoadmap,
        missingSkills: learnData.missingSkills || state.missingSkills,
        learningResources: learnData.resources || state.learningResources,
        weeklySchedule: learnData.weeklySchedule || state.weeklySchedule,
        projects: nextProjects,
        weeklyActionPlan: weeklyData.plan || state.weeklyActionPlan,
        aiNextRecommendation: weeklyData.nextRecommendation || state.aiNextRecommendation,
        dataSources: {
          ...state.dataSources,
          roadmap: roadmapData.source === 'ai' ? 'ai' : 'fallback',
          learning: learnData.source === 'ai' ? 'ai' : 'fallback',
          projects: projData.source === 'ai' ? 'ai' : 'fallback',
          weeklyPlan: weeklyData.source === 'ai' ? 'ai' : 'fallback',
        },
      };

      persistState(nextState);
      setCurrentView('roadmap');
    } catch (err) {
      setLastError(err instanceof Error ? err.message : 'Failed to build personalized career path.');
    } finally {
      setBusy('roadmap', false);
      setBusy('learning', false);
      setBusy('projects', false);
    }
  };

  const toggleRoadmapMilestone = (milestoneId: string) => {
    if (!state) return;
    let newlyAcquired: string[] = [];
    const nextRoadmap = state.roadmap.map((m) => {
      if (m.id !== milestoneId) return m;
      const completed = !m.completed;
      if (completed) {
        newlyAcquired = m.skillsRequired;
      }
      return { ...m, completed };
    });

    const mergedSkills = Array.from(
      new Set([...state.profile.acquiredSkills, ...newlyAcquired])
    );

    const nextPending = nextRoadmap.find((m) => !m.completed);
    const nextState: CareerOSState = {
      ...state,
      roadmap: nextRoadmap,
      profile: {
        ...state.profile,
        acquiredSkills: mergedSkills,
      },
      aiNextRecommendation: nextPending
        ? `Focus on Stage ${nextPending.stageNumber}: ${nextPending.title} (${nextPending.estimatedDuration}).`
        : `All 10 stages completed! Apply to internships and hackathons aligned with ${state.profile.targetCareer}.`,
    };
    persistState(nextState);
  };

  const regenerateRoadmap = async () => {
    if (!state) return;
    setBusy('roadmap', true);
    setLastError(null);
    try {
      const res = await fetch('/api/ai/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: state.profile,
          targetCareer: state.profile.targetCareer,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate roadmap.');

      setFallbackNotice((prev) => ({
        ...prev,
        roadmap: data.source === 'fallback' ? data.fallbackReason : null,
      }));
      persistState({
        ...state,
        roadmap: data.roadmap,
        dataSources: {
          ...state.dataSources,
          roadmap: data.source === 'ai' ? 'ai' : 'fallback',
        },
      });
    } catch (err) {
      setLastError(err instanceof Error ? err.message : 'Failed to regenerate roadmap.');
    } finally {
      setBusy('roadmap', false);
    }
  };

  const toggleLearningResource = (resourceId: string) => {
    if (!state) return;
    let deltaStreak = 0;
    let unlockedSkill = '';
    const nextResources = state.learningResources.map((r) => {
      if (r.id !== resourceId) return r;
      const completed = !r.completed;
      if (completed) {
        deltaStreak = 1;
        unlockedSkill = r.skillTarget;
      }
      return { ...r, completed };
    });

    const completedIds = nextResources.filter((r) => r.completed).map((r) => r.id);
    const acquiredSkills = unlockedSkill
      ? Array.from(new Set([...state.profile.acquiredSkills, unlockedSkill]))
      : state.profile.acquiredSkills;

    persistState({
      ...state,
      learningResources: nextResources,
      profile: {
        ...state.profile,
        completedLessonIds: completedIds,
        acquiredSkills,
        streakDays: Math.max(1, state.profile.streakDays + deltaStreak),
      },
    });
  };

  const toggleScheduleDay = (day: string) => {
    if (!state) return;
    const nextSchedule = state.weeklySchedule.map((item) =>
      item.day === day ? { ...item, completed: !item.completed } : item
    );
    persistState({ ...state, weeklySchedule: nextSchedule });
  };

  const regenerateLearningPlan = async () => {
    if (!state) return;
    setBusy('learning', true);
    setLastError(null);
    try {
      const res = await fetch('/api/ai/learning', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: state.profile }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not refresh learning plan.');

      setFallbackNotice((prev) => ({
        ...prev,
        learning: data.source === 'fallback' ? data.fallbackReason : null,
      }));

      persistState({
        ...state,
        missingSkills: data.missingSkills,
        learningResources: data.resources,
        weeklySchedule: data.weeklySchedule,
        dataSources: {
          ...state.dataSources,
          learning: data.source === 'ai' ? 'ai' : 'fallback',
        },
      });
    } catch (err) {
      setLastError(err instanceof Error ? err.message : 'Failed to refresh learning plan.');
    } finally {
      setBusy('learning', false);
    }
  };

  const updateProjectStatus = (projectId: string, status: ProjectIdea['status']) => {
    if (!state) return;
    const nextProjects = state.projects.map((p) =>
      p.id === projectId ? { ...p, status } : p
    );
    persistState({ ...state, projects: nextProjects });
  };

  const toggleProjectStep = (projectId: string, stepIndex: number) => {
    if (!state) return;
    const nextProjects = state.projects.map((p) => {
      if (p.id !== projectId) return p;
      const exists = p.completedSteps.includes(stepIndex);
      const completedSteps = exists
        ? p.completedSteps.filter((i) => i !== stepIndex)
        : [...p.completedSteps, stepIndex].sort((a, b) => a - b);
      const allDone = completedSteps.length >= p.steps.length && p.steps.length > 0;
      const nextStatus: ProjectIdea['status'] = allDone
        ? 'Completed'
        : completedSteps.length > 0
          ? 'In Progress'
          : p.status === 'Completed'
            ? 'In Progress'
            : p.status;
      return { ...p, completedSteps, status: nextStatus };
    });
    persistState({ ...state, projects: nextProjects });
  };

  const regenerateProjects = async () => {
    if (!state) return;
    setBusy('projects', true);
    setLastError(null);
    try {
      const res = await fetch('/api/ai/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: state.profile }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate projects.');

      setFallbackNotice((prev) => ({
        ...prev,
        projects: data.source === 'fallback' ? data.fallbackReason : null,
      }));
      persistState({
        ...state,
        projects: data.projects,
        dataSources: {
          ...state.dataSources,
          projects: data.source === 'ai' ? 'ai' : 'fallback',
        },
      });
    } catch (err) {
      setLastError(err instanceof Error ? err.message : 'Failed to generate projects.');
    } finally {
      setBusy('projects', false);
    }
  };

  const toggleOpportunityBookmark = (oppId: string) => {
    if (!state) return;
    const exists = state.profile.bookmarkedOpportunityIds.includes(oppId);
    const nextBookmarks = exists
      ? state.profile.bookmarkedOpportunityIds.filter((id) => id !== oppId)
      : [...state.profile.bookmarkedOpportunityIds, oppId];
    persistState({
      ...state,
      profile: {
        ...state.profile,
        bookmarkedOpportunityIds: nextBookmarks,
      },
    });
  };

  const toggleWeeklyAction = (actionId: string) => {
    if (!state) return;
    const nextPlan = state.weeklyActionPlan.map((a) =>
      a.id === actionId ? { ...a, completed: !a.completed } : a
    );
    persistState({ ...state, weeklyActionPlan: nextPlan });
  };

  const regenerateWeeklyPlan = async () => {
    if (!state) return;
    setBusy('weeklyPlan', true);
    setLastError(null);
    try {
      const res = await fetch('/api/ai/weekly-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: state.profile,
          roadmap: state.roadmap,
          projects: state.projects,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate weekly plan.');

      setFallbackNotice((prev) => ({
        ...prev,
        weeklyPlan: data.source === 'fallback' ? data.fallbackReason : null,
      }));
      persistState({
        ...state,
        weeklyActionPlan: data.plan,
        aiNextRecommendation: data.nextRecommendation || state.aiNextRecommendation,
        dataSources: {
          ...state.dataSources,
          weeklyPlan: data.source === 'ai' ? 'ai' : 'fallback',
        },
      });
    } catch (err) {
      setLastError(err instanceof Error ? err.message : 'Failed to generate weekly plan.');
    } finally {
      setBusy('weeklyPlan', false);
    }
  };

  const sendAgentMessage = async (message: string) => {
    if (!state || !message.trim()) return;
    const userMsg: ChatMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      content: message.trim(),
      timestamp: new Date().toISOString(),
    };

    const updatedHistory = [...state.chatHistory, userMsg];
    persistState({ ...state, chatHistory: updatedHistory });

    setBusy('agent', true);
    setLastError(null);
    try {
      const res = await fetch('/api/ai/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: message.trim(),
          profile: state.profile,
          roadmap: state.roadmap,
          projects: state.projects,
          missingSkills: state.missingSkills,
          history: updatedHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI Agent failed to respond.');

      const assistantMsg: ChatMessage = {
        id: `msg-a-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString(),
        source: data.source === 'ai' ? 'ai' : 'fallback',
        recommendedAction: data.recommendedAction,
      };

      setFallbackNotice((prev) => ({
        ...prev,
        agent: data.source === 'fallback' ? data.fallbackReason : null,
      }));

      persistState({
        ...state,
        chatHistory: [...updatedHistory, assistantMsg],
      });
    } catch (err) {
      setLastError(err instanceof Error ? err.message : 'Failed to reach Career Agent.');
    } finally {
      setBusy('agent', false);
    }
  };

  const updateProfile = (patch: Partial<StudentProfile>) => {
    if (!state) return;
    persistState({
      ...state,
      profile: {
        ...state.profile,
        ...patch,
      },
    });
  };

  const addAcquiredSkill = (skill: string) => {
    if (!state || !skill.trim()) return;
    const clean = skill.trim();
    if (state.profile.acquiredSkills.includes(clean)) return;
    persistState({
      ...state,
      profile: {
        ...state.profile,
        acquiredSkills: [...state.profile.acquiredSkills, clean],
      },
      missingSkills: state.missingSkills.filter(
        (m) => m.toLowerCase() !== clean.toLowerCase()
      ),
    });
  };

  const removeAcquiredSkill = (skill: string) => {
    if (!state) return;
    persistState({
      ...state,
      profile: {
        ...state.profile,
        acquiredSkills: state.profile.acquiredSkills.filter((s) => s !== skill),
      },
    });
  };

  const resetDemoToRahul = async () => {
    setLoading(true);
    setLastError(null);
    setFallbackNotice({});
    try {
      const res = await fetch('/api/state/rahul-demo/reset', { method: 'POST' });
      const data = await res.json();
      if (data.state) {
        persistState(data.state);
      }
    } catch (err) {
      setLastError(err instanceof Error ? err.message : 'Failed to reset demo profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CareerContext.Provider
      value={{
        state,
        opportunities,
        currentView,
        setCurrentView,
        loading,
        aiBusy,
        lastError,
        clearError,
        fallbackNotice,
        runCareerAssessment,
        selectTargetCareer,
        toggleRoadmapMilestone,
        regenerateRoadmap,
        toggleLearningResource,
        toggleScheduleDay,
        regenerateLearningPlan,
        updateProjectStatus,
        toggleProjectStep,
        regenerateProjects,
        toggleOpportunityBookmark,
        toggleWeeklyAction,
        regenerateWeeklyPlan,
        sendAgentMessage,
        updateProfile,
        addAcquiredSkill,
        removeAcquiredSkill,
        resetDemoToRahul,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
};

export function useCareer(): CareerContextValue {
  const ctx = useContext(CareerContext);
  if (!ctx) {
    throw new Error('useCareer must be used inside CareerProvider');
  }
  return ctx;
}
