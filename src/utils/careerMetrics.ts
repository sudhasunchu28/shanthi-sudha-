import type { CareerOSState } from '../types/career';

export interface DerivedCareerMetrics {
  readinessScore: number;
  roadmapCompletionPct: number;
  completedMilestones: number;
  totalMilestones: number;
  learningCompletionPct: number;
  completedLessons: number;
  totalLessons: number;
  activeProjectsCount: number;
  completedProjectsCount: number;
  projectProgressPct: number;
  weeklyActionsCompleted: number;
  weeklyActionsTotal: number;
  acquiredSkillsCount: number;
  breakdown: Array<{ label: string; score: number; max: number }>;
}

export function computeDerivedMetrics(state: CareerOSState): DerivedCareerMetrics {
  const totalMilestones = state.roadmap.length || 1;
  const completedMilestones = state.roadmap.filter((m) => m.completed).length;
  const roadmapCompletionPct = Math.round((completedMilestones / totalMilestones) * 100);

  const totalLessons = state.learningResources.length || 1;
  const completedLessons = state.learningResources.filter((l) => l.completed).length;
  const learningCompletionPct = Math.round((completedLessons / totalLessons) * 100);

  const trackedProjects = state.projects.filter((p) => p.status !== 'Recommended');
  const activeProjectsCount = trackedProjects.filter((p) => p.status !== 'Completed').length;
  const completedProjectsCount = state.projects.filter((p) => p.status === 'Completed').length;

  let projectProgressPct = 0;
  if (trackedProjects.length > 0) {
    const sum = trackedProjects.reduce((acc, proj) => {
      const totalSteps = proj.steps.length || 1;
      const done = proj.status === 'Completed' ? totalSteps : proj.completedSteps.length;
      return acc + Math.min(1, done / totalSteps);
    }, 0);
    projectProgressPct = Math.round((sum / trackedProjects.length) * 100);
  }

  const weeklyActionsTotal = state.weeklyActionPlan.length || 1;
  const weeklyActionsCompleted = state.weeklyActionPlan.filter((a) => a.completed).length;

  const acquiredSkillsCount = state.profile.acquiredSkills.length;
  const targetSkillDenom = Math.max(8, acquiredSkillsCount + state.missingSkills.length);
  const skillsRatio = Math.min(1, acquiredSkillsCount / targetSkillDenom);

  const assessmentPts = state.assessmentCompleted ? 15 : 0;
  const roadmapPts = Math.round((completedMilestones / totalMilestones) * 35);
  const skillsPts = Math.round(skillsRatio * 20);
  const learningPts = Math.round((completedLessons / totalLessons) * 15);
  const projectPts = Math.round((projectProgressPct / 100) * 15);

  const readinessScore = Math.min(
    100,
    assessmentPts + roadmapPts + skillsPts + learningPts + projectPts
  );

  return {
    readinessScore,
    roadmapCompletionPct,
    completedMilestones,
    totalMilestones,
    learningCompletionPct,
    completedLessons,
    totalLessons,
    activeProjectsCount,
    completedProjectsCount,
    projectProgressPct,
    weeklyActionsCompleted,
    weeklyActionsTotal,
    acquiredSkillsCount,
    breakdown: [
      { label: 'Career Assessment', score: assessmentPts, max: 15 },
      { label: 'Roadmap Milestones', score: roadmapPts, max: 35 },
      { label: 'Skills Mastery', score: skillsPts, max: 20 },
      { label: 'Learning Progress', score: learningPts, max: 15 },
      { label: 'Project Execution', score: projectPts, max: 15 },
    ],
  };
}
