import { GoogleGenAI, Type } from '@google/genai';
import type {
  AssessmentInput,
  CareerRecommendation,
  LearningResource,
  ProjectIdea,
  RoadmapMilestone,
  StudentProfile,
  StudyDayPlan,
  WeeklyActionItem,
} from '../src/types/career.ts';

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const MODEL_NAME = 'gemini-4-hydrogen';

async function withRetry<T>(fn: () => Promise<T>, retries = 1): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (i < retries) {
        await new Promise((r) => setTimeout(r, 600 * (i + 1)));
      }
    }
  }
  throw lastErr;
}

export async function generateCareerDiscoveryAI(
  input: AssessmentInput
): Promise<CareerRecommendation[]> {
  const ai = getAiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }

  const prompt = `Analyze this student profile and recommend the top 3 best-fitting career paths.
Student Profile:
- Education Level: ${input.educationLevel}
- Academic Stream: ${input.stream}
- Favourite Subjects: ${input.favouriteSubjects.join(', ')}
- Personal Interests: ${input.interests.join(', ')}
- Strongest Skills: ${input.strongestSkills.join(', ')}
- Hobbies: ${input.hobbies.join(', ')}
- Preferred Work Style: ${input.workStyle}
- Career Ambition: ${input.ambition}
- Areas to Explore: ${input.exploreAreas.join(', ')}

Return exactly 3 career recommendations ordered by matchScore descending (between 75 and 98). Tailor qualifications and reasoning specifically to their current education level (${input.educationLevel}).`;

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction:
          'You are PathPilot AI, an expert academic and career counselor for Class 10, Class 12, undergraduate, engineering, and fresher students. Provide realistic, encouraging, concrete career analysis.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              matchScore: { type: Type.INTEGER },
              summary: { type: Type.STRING },
              whyThisCareer: { type: Type.STRING },
              requiredQualifications: { type: Type.ARRAY, items: { type: Type.STRING } },
              technicalSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              softSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              futurePossibilities: { type: Type.ARRAY, items: { type: Type.STRING } },
              alternativeOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: [
              'id',
              'title',
              'matchScore',
              'summary',
              'whyThisCareer',
              'requiredQualifications',
              'technicalSkills',
              'softSkills',
              'futurePossibilities',
              'alternativeOptions',
            ],
          },
        },
      },
    })
  );

  const parsed = JSON.parse((response.text ?? '[]').trim()) as Omit<CareerRecommendation, 'source'>[];
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('AI returned an empty career recommendation list.');
  }
  return parsed.slice(0, 3).map((item, idx) => ({
    ...item,
    id: item.id || `career-ai-${idx + 1}`,
    source: 'ai',
  }));
}

export async function generateRoadmapAI(
  profile: StudentProfile,
  targetCareer: string
): Promise<RoadmapMilestone[]> {
  const ai = getAiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }

  const prompt = `Create a 10-stage individualized career roadmap for a student pursuing "${targetCareer}".
Student Context:
- Name: ${profile.name}
- Education Level: ${profile.educationLevel}
- Stream: ${profile.stream}
- Strongest Skills: ${profile.strongestSkills.join(', ')}
- Acquired Skills: ${profile.acquiredSkills.join(', ')}

For recommendedResources, ONLY use real, verifiable URLs from well-known platforms such as:
- https://cs50.harvard.edu/x/
- https://docs.python.org/3/tutorial/
- https://www.khanacademy.org/
- https://www.kaggle.com/learn
- https://course.fast.ai/
- https://neetcode.io/roadmap
- https://roadmap.sh/
- https://developer.mozilla.org/en-US/docs/Learn
- https://www.freecodecamp.org/learn/
- https://pytorch.org/tutorials/
- https://scikit-learn.org/stable/user_guide.html
- https://huggingface.co/learn
- https://www.techinterviewhandbook.org/
- https://mlh.io/
- https://devpost.com/hackathons
- https://summerofcode.withgoogle.com/

Create exactly 10 progressive stages from foundational basics up to internships, interviews, and entry-level job applications.`;

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction:
          'You are PathPilot AI Career Architect. Generate 10 concrete, realistic stages with actionable practicalTasks and verified educational URLs only. Never invent fake URLs.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              stageNumber: { type: Type.INTEGER },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              skillsRequired: { type: Type.ARRAY, items: { type: Type.STRING } },
              estimatedDuration: { type: Type.STRING },
              recommendedResources: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    provider: { type: Type.STRING },
                    url: { type: Type.STRING },
                    type: { type: Type.STRING },
                  },
                  required: ['title', 'provider', 'url', 'type'],
                },
              },
              practicalTasks: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: [
              'id',
              'stageNumber',
              'title',
              'description',
              'skillsRequired',
              'estimatedDuration',
              'recommendedResources',
              'practicalTasks',
            ],
          },
        },
      },
    })
  );

  const parsed = JSON.parse((response.text ?? '[]').trim()) as Omit<RoadmapMilestone, 'completed'>[];
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('AI returned an empty roadmap.');
  }

  return parsed.map((stage, idx) => ({
    ...stage,
    id: stage.id || `ms-ai-${idx + 1}`,
    stageNumber: stage.stageNumber || idx + 1,
    recommendedResources: (stage.recommendedResources || []).map((r) => ({
      ...r,
      type: normalizeResourceType(r.type),
    })),
    completed: false,
  }));
}

export async function generateLearningPlanAI(profile: StudentProfile): Promise<{
  missingSkills: string[];
  resources: LearningResource[];
  weeklySchedule: StudyDayPlan[];
}> {
  const ai = getAiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }

  const prompt = `Generate a skill-gap analysis, 6 curated learning resources, and a 7-day study schedule (Mon-Sun) for:
- Target Career: ${profile.targetCareer}
- Education Level: ${profile.educationLevel}
- Current Skills: ${profile.acquiredSkills.concat(profile.strongestSkills).join(', ')}

CRITICAL: Only use real, verifiable URLs from these legitimate platforms:
https://cs50.harvard.edu/python/
https://docs.python.org/3/tutorial/
https://www.khanacademy.org/math/linear-algebra
https://www.3blue1brown.com/topics/linear-algebra
https://www.kaggle.com/learn
https://neetcode.io/practice
https://pytorch.org/tutorials/
https://developers.google.com/machine-learning/crash-course
https://www.freecodecamp.org/learn/
https://developer.mozilla.org/en-US/docs/Learn
https://roadmap.sh/
https://huggingface.co/learn`;

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction:
          'You are PathPilot AI Learning Companion. Identify real missing skills, recommend legitimate free courses/docs/practice tools with real URLs, and build a balanced 7-day study schedule.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            resources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  provider: { type: Type.STRING },
                  type: { type: Type.STRING },
                  url: { type: Type.STRING },
                  skillTarget: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  level: { type: Type.STRING },
                },
                required: ['id', 'title', 'provider', 'type', 'url', 'skillTarget', 'duration', 'level'],
              },
            },
            weeklySchedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  focus: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  task: { type: Type.STRING },
                },
                required: ['day', 'focus', 'duration', 'task'],
              },
            },
          },
          required: ['missingSkills', 'resources', 'weeklySchedule'],
        },
      },
    })
  );

  const parsed = JSON.parse((response.text ?? '{}').trim()) as {
    missingSkills: string[];
    resources: Omit<LearningResource, 'completed'>[];
    weeklySchedule: Omit<StudyDayPlan, 'completed'>[];
  };

  if (!parsed.resources?.length || !parsed.weeklySchedule?.length) {
    throw new Error('AI returned an incomplete learning plan.');
  }

  return {
    missingSkills: parsed.missingSkills || [],
    resources: parsed.resources.map((r, i) => ({
      ...r,
      id: r.id || `lr-ai-${i + 1}`,
      type: normalizeResourceType(r.type),
      level: normalizeLevel(r.level),
      completed: profile.completedLessonIds.includes(r.id),
    })),
    weeklySchedule: parsed.weeklySchedule.map((d) => ({ ...d, completed: false })),
  };
}

export async function generateProjectsAI(profile: StudentProfile): Promise<ProjectIdea[]> {
  const ai = getAiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }

  const prompt = `Recommend 3 portfolio projects (one Beginner, one Intermediate, one Advanced) for:
- Target Career: ${profile.targetCareer}
- Education Level: ${profile.educationLevel}
- Current Skills: ${profile.acquiredSkills.concat(profile.strongestSkills).join(', ')}
- Interests: ${profile.interests.join(', ')}

Include a clear problemStatement, step-by-step development steps, expectedOutcome, and GitHub portfolio suggestions.`;

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction:
          'You are PathPilot AI Project Architect. Propose practical, hackathon-worthy, resume-ready projects appropriate for the student level.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              problemStatement: { type: Type.STRING },
              description: { type: Type.STRING },
              technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
              difficulty: { type: Type.STRING },
              steps: { type: Type.ARRAY, items: { type: Type.STRING } },
              expectedOutcome: { type: Type.STRING },
              githubSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: [
              'id',
              'title',
              'problemStatement',
              'description',
              'technologies',
              'difficulty',
              'steps',
              'expectedOutcome',
              'githubSuggestions',
            ],
          },
        },
      },
    })
  );

  const parsed = JSON.parse((response.text ?? '[]').trim()) as Omit<
    ProjectIdea,
    'status' | 'completedSteps'
  >[];

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('AI returned no project ideas.');
  }

  return parsed.slice(0, 3).map((p, i) => ({
    ...p,
    id: p.id || `proj-ai-${i + 1}`,
    difficulty: normalizeLevel(p.difficulty),
    status: i === 0 ? 'Saved' : 'Recommended',
    completedSteps: [],
  }));
}

export async function generateWeeklyActionPlanAI(
  profile: StudentProfile,
  roadmap: RoadmapMilestone[],
  projects: ProjectIdea[]
): Promise<{ plan: WeeklyActionItem[]; nextRecommendation: string }> {
  const ai = getAiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }

  const completedCount = roadmap.filter((m) => m.completed).length;
  const nextMilestone = roadmap.find((m) => !m.completed);
  const activeProject = projects.find((p) => p.status === 'In Progress' || p.status === 'Saved') || projects[0];

  const prompt = `Generate a personalized Monday-to-Sunday weekly career action plan and a 1-sentence nextRecommendation for:
- Student: ${profile.name} (${profile.educationLevel})
- Target Career: ${profile.targetCareer}
- Roadmap Progress: ${completedCount}/${roadmap.length} stages completed
- Next Unfinished Stage: ${nextMilestone ? `${nextMilestone.stageNumber}. ${nextMilestone.title}` : 'All stages completed'}
- Active Project: ${activeProject ? activeProject.title : 'None yet'}
- Acquired Skills: ${profile.acquiredSkills.join(', ')}`;

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction:
          'You are PathPilot AI Personal Career Agent. Build concrete daily actions for Monday through Sunday referencing the student’s actual target career, milestone, and active project.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            nextRecommendation: { type: Type.STRING },
            plan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  day: { type: Type.STRING },
                  title: { type: Type.STRING },
                  detail: { type: Type.STRING },
                  category: { type: Type.STRING },
                },
                required: ['id', 'day', 'title', 'detail', 'category'],
              },
            },
          },
          required: ['nextRecommendation', 'plan'],
        },
      },
    })
  );

  const parsed = JSON.parse((response.text ?? '{}').trim()) as {
    nextRecommendation: string;
    plan: Omit<WeeklyActionItem, 'completed'>[];
  };

  if (!parsed.plan?.length) {
    throw new Error('AI returned an empty weekly action plan.');
  }

  return {
    nextRecommendation: parsed.nextRecommendation || 'Continue your next roadmap milestone.',
    plan: parsed.plan.map((item, idx) => ({
      ...item,
      id: item.id || `wa-ai-${idx + 1}`,
      category: normalizeActionCategory(item.category),
      completed: false,
    })),
  };
}

export async function chatWithCareerAgentAI(params: {
  message: string;
  profile: StudentProfile;
  roadmap: RoadmapMilestone[];
  projects: ProjectIdea[];
  missingSkills: string[];
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
}): Promise<{
  reply: string;
  recommendedAction?: { label: string; view: 'roadmap' | 'learn' | 'projects' | 'opportunities' | 'discover' };
}> {
  const ai = getAiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }

  const completedStages = params.roadmap.filter((r) => r.completed).map((r) => `Stage ${r.stageNumber}: ${r.title}`);
  const pendingStages = params.roadmap.filter((r) => !r.completed).slice(0, 3).map((r) => `Stage ${r.stageNumber}: ${r.title}`);
  const activeProjects = params.projects.filter((p) => p.status !== 'Recommended').map((p) => `${p.title} (${p.status})`);

  const systemInstruction = `You are PathPilot AI Career Agent, a dedicated personal career mentor for ${params.profile.name}.
Always base your advice on the student's real saved profile and progress:
- Name: ${params.profile.name}
- Education Level: ${params.profile.educationLevel} (${params.profile.stream})
- Target Career: ${params.profile.targetCareer}
- Strongest & Acquired Skills: ${[...new Set([...params.profile.strongestSkills, ...params.profile.acquiredSkills])].join(', ')}
- Missing Skills: ${params.missingSkills.join(', ')}
- Completed Roadmap Stages: ${completedStages.join('; ') || 'None yet'}
- Upcoming Roadmap Stages: ${pendingStages.join('; ') || 'Completed all'}
- Active/Saved Projects: ${activeProjects.join('; ') || 'None saved yet'}
- Learning Streak: ${params.profile.streakDays} days

Keep responses crisp, encouraging, actionable, and grounded in their actual stage and education level. Suggest which module they should visit next when helpful.`;

  const recentHistory = params.history
    .slice(-6)
    .map((m) => `${m.role === 'user' ? 'Student' : 'Career Agent'}: ${m.content}`)
    .join('\n');

  const prompt = `${recentHistory ? `Recent Conversation:\n${recentHistory}\n\n` : ''}Student Question: ${params.message}`;

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING },
            recommendedView: {
              type: Type.STRING,
              description: 'One of: roadmap, learn, projects, opportunities, discover, or none',
            },
            recommendedActionLabel: {
              type: Type.STRING,
              description: 'Short 2-4 word button label if recommendedView is not none',
            },
          },
          required: ['reply', 'recommendedView', 'recommendedActionLabel'],
        },
      },
    })
  );

  const parsed = JSON.parse((response.text ?? '{}').trim()) as {
    reply: string;
    recommendedView: string;
    recommendedActionLabel: string;
  };

  if (!parsed.reply) {
    throw new Error('AI Career Agent returned an empty response.');
  }

  const validViews = ['roadmap', 'learn', 'projects', 'opportunities', 'discover'] as const;
  const matchedView = validViews.find((v) => v === parsed.recommendedView);

  return {
    reply: parsed.reply,
    recommendedAction:
      matchedView && parsed.recommendedActionLabel
        ? { label: parsed.recommendedActionLabel, view: matchedView }
        : undefined,
  };
}

function normalizeResourceType(
  raw: string
): 'Course' | 'Video' | 'Documentation' | 'Practice' | 'Certification' | 'Exercise' {
  const lower = raw.toLowerCase();
  if (lower.includes('video')) return 'Video';
  if (lower.includes('doc')) return 'Documentation';
  if (lower.includes('practice')) return 'Practice';
  if (lower.includes('cert')) return 'Certification';
  if (lower.includes('exer')) return 'Exercise';
  return 'Course';
}

function normalizeLevel(raw: string): 'Beginner' | 'Intermediate' | 'Advanced' {
  const lower = raw.toLowerCase();
  if (lower.includes('adv')) return 'Advanced';
  if (lower.includes('inter')) return 'Intermediate';
  return 'Beginner';
}

function normalizeActionCategory(
  raw: string
): 'Learning' | 'Practice' | 'Project' | 'Portfolio' | 'Opportunities' | 'Review' {
  const lower = raw.toLowerCase();
  if (lower.includes('prac')) return 'Practice';
  if (lower.includes('proj')) return 'Project';
  if (lower.includes('port') || lower.includes('git')) return 'Portfolio';
  if (lower.includes('opp') || lower.includes('hack')) return 'Opportunities';
  if (lower.includes('rev')) return 'Review';
  return 'Learning';
}
