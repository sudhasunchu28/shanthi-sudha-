import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import type { AssessmentInput, CareerOSState, StudentProfile } from './src/types/career.ts';
import {
  VERIFIED_OPPORTUNITIES,
  createFallbackLearning,
  createFallbackProjects,
  createFallbackRecommendations,
  createFallbackRoadmap,
  createFallbackWeeklyPlan,
} from './server/fallbackData.ts';
import {
  chatWithCareerAgentAI,
  generateCareerDiscoveryAI,
  generateLearningPlanAI,
  generateProjectsAI,
  generateRoadmapAI,
  generateWeeklyActionPlanAI,
} from './server/gemini.ts';
import { getProfileState, resetDemoProfile, saveProfileState } from './server/store.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '2mb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'PathPilot AI Career OS' });
  });

  // Opportunities catalog
  app.get('/api/opportunities', (_req, res) => {
    res.json({ opportunities: VERIFIED_OPPORTUNITIES });
  });

  // Get or reset student state
  app.get('/api/state/:profileId', (req, res) => {
    const state = getProfileState(req.params.profileId);
    res.json({ state });
  });

  app.put('/api/state/:profileId', (req, res) => {
    const incoming = req.body as CareerOSState;
    if (!incoming || !incoming.profile) {
      res.status(400).json({ error: 'Invalid CareerOSState payload.' });
      return;
    }
    const saved = saveProfileState(req.params.profileId, incoming);
    res.json({ state: saved });
  });

  app.post('/api/state/rahul-demo/reset', (_req, res) => {
    const fresh = resetDemoProfile();
    res.json({ state: fresh });
  });

  // AI Route 1: Career Discovery Assessment
  app.post('/api/ai/discover', async (req, res) => {
    const input = req.body as AssessmentInput;
    if (!input || !input.educationLevel) {
      res.status(400).json({ error: 'Please complete the assessment fields before submitting.' });
      return;
    }

    try {
      const recommendations = await generateCareerDiscoveryAI(input);
      res.json({ source: 'ai', recommendations });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'AI service unavailable';
      const fallback = createFallbackRecommendations(input);
      res.json({
        source: 'fallback',
        fallbackReason: message,
        recommendations: fallback,
      });
    }
  });

  // AI Route 2: Personalized 10-Stage Roadmap
  app.post('/api/ai/roadmap', async (req, res) => {
    const { profile, targetCareer } = req.body as {
      profile: StudentProfile;
      targetCareer: string;
    };
    if (!profile || !targetCareer) {
      res.status(400).json({ error: 'Profile and targetCareer are required.' });
      return;
    }

    try {
      const roadmap = await generateRoadmapAI(profile, targetCareer);
      res.json({ source: 'ai', roadmap });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'AI service unavailable';
      const fallback = createFallbackRoadmap(targetCareer);
      res.json({
        source: 'fallback',
        fallbackReason: message,
        roadmap: fallback,
      });
    }
  });

  // AI Route 3: Learning Companion & Skill Gap Analysis
  app.post('/api/ai/learning', async (req, res) => {
    const { profile } = req.body as { profile: StudentProfile };
    if (!profile || !profile.targetCareer) {
      res.status(400).json({ error: 'Student profile with targetCareer is required.' });
      return;
    }

    try {
      const data = await generateLearningPlanAI(profile);
      res.json({ source: 'ai', ...data });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'AI service unavailable';
      const fallback = createFallbackLearning(profile.targetCareer);
      res.json({
        source: 'fallback',
        fallbackReason: message,
        ...fallback,
      });
    }
  });

  // AI Route 4: Project Builder
  app.post('/api/ai/projects', async (req, res) => {
    const { profile } = req.body as { profile: StudentProfile };
    if (!profile || !profile.targetCareer) {
      res.status(400).json({ error: 'Student profile is required.' });
      return;
    }

    try {
      const projects = await generateProjectsAI(profile);
      res.json({ source: 'ai', projects });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'AI service unavailable';
      const fallback = createFallbackProjects(profile.targetCareer);
      res.json({
        source: 'fallback',
        fallbackReason: message,
        projects: fallback,
      });
    }
  });

  // AI Route 5: Weekly Action Plan
  app.post('/api/ai/weekly-plan', async (req, res) => {
    const { profile, roadmap, projects } = req.body as Pick<
      CareerOSState,
      'profile' | 'roadmap' | 'projects'
    >;
    if (!profile) {
      res.status(400).json({ error: 'Student profile is required.' });
      return;
    }

    try {
      const data = await generateWeeklyActionPlanAI(profile, roadmap || [], projects || []);
      res.json({ source: 'ai', ...data });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'AI service unavailable';
      const plan = createFallbackWeeklyPlan(profile.targetCareer);
      res.json({
        source: 'fallback',
        fallbackReason: message,
        plan,
        nextRecommendation: `Continue working on your next ${profile.targetCareer} milestone and push one project update to GitHub this week.`,
      });
    }
  });

  // AI Route 6: Personal AI Career Agent Chat
  app.post('/api/ai/agent', async (req, res) => {
    const { message, profile, roadmap, projects, missingSkills, history } = req.body as {
      message: string;
      profile: StudentProfile;
      roadmap: CareerOSState['roadmap'];
      projects: CareerOSState['projects'];
      missingSkills: string[];
      history: Array<{ role: 'user' | 'assistant'; content: string }>;
    };

    if (!message || !profile) {
      res.status(400).json({ error: 'Message and student profile are required.' });
      return;
    }

    try {
      const result = await chatWithCareerAgentAI({
        message,
        profile,
        roadmap: roadmap || [],
        projects: projects || [],
        missingSkills: missingSkills || [],
        history: history || [],
      });
      res.json({ source: 'ai', ...result });
    } catch (err) {
      const errorReason = err instanceof Error ? err.message : 'AI service unavailable';
      const completed = (roadmap || []).filter((m) => m.completed).length;
      const total = (roadmap || []).length || 10;
      const nextStage = (roadmap || []).find((m) => !m.completed);
      const activeProj = (projects || []).find((p) => p.status === 'In Progress') || (projects || [])[0];

      const reply = [
        `Live AI is currently in offline fallback mode (${errorReason}), so here is guidance derived directly from your saved profile:`,
        `• Target Career: ${profile.targetCareer} (${profile.educationLevel})`,
        `• Progress: ${completed}/${total} roadmap stages completed, ${profile.streakDays}-day learning streak.`,
        nextStage
          ? `• Recommended Next Step: Focus on Stage ${nextStage.stageNumber} (${nextStage.title}) — estimated ${nextStage.estimatedDuration}.`
          : `• Recommended Next Step: Begin applying to internships and hackathons via the Opportunities tab.`,
        activeProj
          ? `• Active Project Focus: Continue "${activeProj.title}" (${activeProj.completedSteps.length}/${activeProj.steps.length} steps done).`
          : '',
      ]
        .filter(Boolean)
        .join('\n');

      res.json({
        source: 'fallback',
        fallbackReason: errorReason,
        reply,
        recommendedAction: nextStage
          ? { label: `Go to Stage ${nextStage.stageNumber}`, view: 'roadmap' }
          : { label: 'Explore Opportunities', view: 'opportunities' },
      });
    }
  });

  // Vite middleware in dev, static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PathPilot AI server running on http://localhost:${PORT}`);
  });
}

startServer();
