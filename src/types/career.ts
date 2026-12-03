export type EducationLevel =
  | 'Class 10'
  | 'Intermediate / Class 12'
  | 'Undergraduate'
  | 'Engineering'
  | 'Fresher';

export type WorkStyle =
  | 'Research & Deep Problem Solving'
  | 'Building Products & Engineering'
  | 'Data Analysis & Pattern Finding'
  | 'Design & Creative Systems'
  | 'Leadership & Strategy';

export type AppView =
  | 'landing'
  | 'dashboard'
  | 'discover'
  | 'roadmap'
  | 'learn'
  | 'projects'
  | 'opportunities'
  | 'agent'
  | 'profile';

export interface StudentProfile {
  id: string;
  name: string;
  avatarUrl: string;
  educationLevel: EducationLevel;
  stream: string;
  favouriteSubjects: string[];
  interests: string[];
  strongestSkills: string[];
  hobbies: string[];
  workStyle: WorkStyle | string;
  ambition: string;
  exploreAreas: string[];
  targetCareer: string;
  streakDays: number;
  completedLessonIds: string[];
  acquiredSkills: string[];
  bookmarkedOpportunityIds: string[];
  isDemoProfile: boolean;
}

export interface CareerRecommendation {
  id: string;
  title: string;
  matchScore: number;
  summary: string;
  whyThisCareer: string;
  requiredQualifications: string[];
  technicalSkills: string[];
  softSkills: string[];
  futurePossibilities: string[];
  alternativeOptions: string[];
  source: 'ai' | 'fallback';
}

export interface ExternalResourceLink {
  title: string;
  provider: string;
  url: string;
  type: 'Course' | 'Video' | 'Documentation' | 'Practice' | 'Certification' | 'Exercise';
}

export interface RoadmapMilestone {
  id: string;
  stageNumber: number;
  title: string;
  description: string;
  skillsRequired: string[];
  estimatedDuration: string;
  recommendedResources: ExternalResourceLink[];
  practicalTasks: string[];
  completed: boolean;
}

export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  type: 'Course' | 'Video' | 'Documentation' | 'Practice' | 'Certification' | 'Exercise';
  url: string;
  skillTarget: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  completed: boolean;
}

export interface StudyDayPlan {
  day: string;
  focus: string;
  duration: string;
  task: string;
  completed: boolean;
}

export interface ProjectIdea {
  id: string;
  title: string;
  problemStatement: string;
  description: string;
  technologies: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  steps: string[];
  expectedOutcome: string;
  githubSuggestions: string[];
  status: 'Recommended' | 'Saved' | 'In Progress' | 'Completed';
  completedSteps: number[];
}

export type OpportunityCategory =
  | 'Hackathons'
  | 'Buildathons'
  | 'Internships'
  | 'Coding Competitions'
  | 'Scholarships'
  | 'Workshops'
  | 'Fellowships';

export interface OpportunityItem {
  id: string;
  name: string;
  category: OpportunityCategory;
  organizer: string;
  description: string;
  eligibility: string;
  deadline: string;
  mode: 'Online' | 'Hybrid' | 'In-Person';
  location: string;
  registrationUrl: string;
  sourceLabel: 'Official Portal' | 'Curated Sample';
  recommendedFor?: string[];
}

export interface WeeklyActionItem {
  id: string;
  day: string;
  title: string;
  detail: string;
  category: 'Learning' | 'Practice' | 'Project' | 'Portfolio' | 'Opportunities' | 'Review';
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  source?: 'ai' | 'fallback';
  recommendedAction?: {
    label: string;
    view: AppView;
  };
}

export interface CareerOSState {
  profile: StudentProfile;
  assessmentCompleted: boolean;
  careerRecommendations: CareerRecommendation[];
  roadmap: RoadmapMilestone[];
  missingSkills: string[];
  learningResources: LearningResource[];
  weeklySchedule: StudyDayPlan[];
  projects: ProjectIdea[];
  weeklyActionPlan: WeeklyActionItem[];
  chatHistory: ChatMessage[];
  aiNextRecommendation: string;
  lastUpdated: string;
  dataSources: {
    discovery: 'ai' | 'fallback';
    roadmap: 'ai' | 'fallback';
    learning: 'ai' | 'fallback';
    projects: 'ai' | 'fallback';
    weeklyPlan: 'ai' | 'fallback';
  };
}

export interface AssessmentInput {
  name?: string;
  educationLevel: EducationLevel;
  stream: string;
  favouriteSubjects: string[];
  interests: string[];
  strongestSkills: string[];
  hobbies: string[];
  workStyle: string;
  ambition: string;
  exploreAreas: string[];
}
