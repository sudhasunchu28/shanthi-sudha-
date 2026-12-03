import type {
  AssessmentInput,
  CareerOSState,
  CareerRecommendation,
  LearningResource,
  OpportunityItem,
  ProjectIdea,
  RoadmapMilestone,
  StudyDayPlan,
  WeeklyActionItem,
} from '../src/types/career.ts';

export const VERIFIED_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'opp-sih',
    name: 'Smart India Hackathon (SIH)',
    category: 'Hackathons',
    organizer: 'Ministry of Education Innovation Cell & AICTE',
    description:
      'National open-innovation hackathon where student teams solve real engineering and civic problem statements submitted by ministries and industry partners.',
    eligibility: 'Indian university, engineering, and higher-secondary student teams (check current cycle guidelines)',
    deadline: 'Annual Cycle · Check Portal',
    mode: 'Hybrid',
    location: 'India (Nodal Centers + Online Screening)',
    registrationUrl: 'https://www.sih.gov.in/',
    sourceLabel: 'Official Portal',
    recommendedFor: ['AI Engineer', 'Full-Stack Software Engineer', 'Data Scientist'],
  },
  {
    id: 'opp-kaggle-comp',
    name: 'Kaggle Getting Started & Featured ML Competitions',
    category: 'Coding Competitions',
    organizer: 'Kaggle (Google)',
    description:
      'Hands-on machine learning and tabular/NLP modeling challenges with public datasets, notebooks, and peer evaluation.',
    eligibility: 'Open globally to students, beginners, and practitioners',
    deadline: 'Rolling Monthly & Seasonal',
    mode: 'Online',
    location: 'Global Online',
    registrationUrl: 'https://www.kaggle.com/competitions',
    sourceLabel: 'Official Portal',
    recommendedFor: ['AI Engineer', 'Machine Learning Engineer', 'Data Scientist'],
  },
  {
    id: 'opp-gsoc',
    name: 'Google Summer of Code (GSoC)',
    category: 'Fellowships',
    organizer: 'Google Open Source',
    description:
      'Global mentoring program connecting students and beginner open-source contributors with real engineering organizations for 12+ week coding projects.',
    eligibility: 'Students & new open-source contributors aged 18+',
    deadline: 'Annual Spring Cohort · Check Schedule',
    mode: 'Online',
    location: 'Remote Worldwide',
    registrationUrl: 'https://summerofcode.withgoogle.com/',
    sourceLabel: 'Official Portal',
    recommendedFor: ['AI Engineer', 'Full-Stack Software Engineer', 'Open Source Developer'],
  },
  {
    id: 'opp-mlh',
    name: 'Major League Hacking (MLH) Global Hackathons',
    category: 'Hackathons',
    organizer: 'Major League Hacking',
    description:
      'Weekend student buildathons and hackathons across AI, web systems, and hardware with mentor office hours and project showcases.',
    eligibility: 'High school (13+) and university students worldwide',
    deadline: 'Weekly Events Year-Round',
    mode: 'Hybrid',
    location: 'Global & Online',
    registrationUrl: 'https://mlh.io/seasons/2026/events',
    sourceLabel: 'Official Portal',
    recommendedFor: ['AI Engineer', 'Product Engineer', 'Full-Stack Software Engineer'],
  },
  {
    id: 'opp-devpost',
    name: 'Devpost AI & Student Buildathons',
    category: 'Buildathons',
    organizer: 'Devpost & Partner Engineering Teams',
    description:
      'Themed online buildathons focused on applied AI agents, developer tools, and social-impact applications with portfolio-ready demo submissions.',
    eligibility: 'Open to students and individual builders (verify track rules)',
    deadline: 'Active Rolling Challenges',
    mode: 'Online',
    location: 'Global Online',
    registrationUrl: 'https://devpost.com/hackathons',
    sourceLabel: 'Official Portal',
    recommendedFor: ['AI Engineer', 'Full-Stack Software Engineer'],
  },
  {
    id: 'opp-icpc-codeforces',
    name: 'Codeforces & Competitive Programming Rounds',
    category: 'Coding Competitions',
    organizer: 'Codeforces',
    description:
      'Rated algorithmic contests that sharpen data structures, mathematical reasoning, and timed coding fluency for technical interviews.',
    eligibility: 'Open to Class 10, Class 12, and university programmers',
    deadline: 'Weekly Rated Contests',
    mode: 'Online',
    location: 'Global Online',
    registrationUrl: 'https://codeforces.com/contests',
    sourceLabel: 'Official Portal',
    recommendedFor: ['AI Engineer', 'Software Engineer', 'Quantitative Analyst'],
  },
  {
    id: 'opp-internshala-ai',
    name: 'Junior AI & Python Developer Internship Track (Sample Listing)',
    category: 'Internships',
    organizer: 'PathPilot Sample Career Board',
    description:
      'Sample early-career internship listing representing entry-level Python scripting, data cleaning, and prototype evaluation roles for intermediate/early-undergrad learners.',
    eligibility: 'Class 12 graduates / 1st-2nd year undergrads with Python & GitHub basics',
    deadline: 'Sample Listing · Browse Live Roles on Internshala',
    mode: 'Online',
    location: 'Remote (India)',
    registrationUrl: 'https://internshala.com/internships/machine-learning-internship/',
    sourceLabel: 'Curated Sample',
    recommendedFor: ['AI Engineer', 'Data Scientist'],
  },
  {
    id: 'opp-inspire-scholarship',
    name: 'INSPIRE Scholarship for Higher Education (SHE)',
    category: 'Scholarships',
    organizer: 'Department of Science & Technology (Govt. of India)',
    description:
      'Merit scholarship supporting Class 12 science stream students pursuing undergraduate degrees in natural and basic sciences or mathematics.',
    eligibility: 'Top Class 12 board performers / national exam qualifiers entering B.Sc./Integrated M.Sc.',
    deadline: 'Annual Portal Window · Verify Dates',
    mode: 'Online',
    location: 'India',
    registrationUrl: 'https://online-inspire.gov.in/',
    sourceLabel: 'Official Portal',
    recommendedFor: ['AI Engineer', 'Research Scientist', 'Data Scientist'],
  },
  {
    id: 'opp-fastai-workshop',
    name: 'DeepLearning.AI & Hugging Face Community Courses',
    category: 'Workshops',
    organizer: 'Hugging Face & DeepLearning.AI',
    description:
      'Free self-paced technical workshops covering open-weight transformers, prompt engineering, and building applied ML demos.',
    eligibility: 'Beginners with foundational Python familiarity',
    deadline: 'Self-Paced · Always Open',
    mode: 'Online',
    location: 'Global Online',
    registrationUrl: 'https://huggingface.co/learn',
    sourceLabel: 'Official Portal',
    recommendedFor: ['AI Engineer', 'Machine Learning Engineer'],
  },
];

export function createFallbackRecommendations(input: AssessmentInput): CareerRecommendation[] {
  const isMathOrTech =
    input.favouriteSubjects.some((s) => /math|computer|physics|coding|tech/i.test(s)) ||
    input.interests.some((i) => /tech|ai|math|problem|software|data/i.test(i)) ||
    /ai|machine learning|software|engineer|data/i.test(input.ambition);

  if (isMathOrTech) {
    return [
      {
        id: 'career-ai-engineer',
        title: 'AI Engineer',
        matchScore: 95,
        summary:
          'Design, train, and deploy intelligent software systems combining machine learning models, reasoning pipelines, and scalable APIs.',
        whyThisCareer: `Your strong interest in ${input.interests.slice(0, 2).join(' and ') || 'technology and problem-solving'} paired with ${input.favouriteSubjects.slice(0, 2).join(' & ') || 'mathematics'} directly aligns with how AI Engineers turn mathematical intuition into working intelligent products.`,
        requiredQualifications: [
          'Strong foundation in Class 11–12 Mathematics (Linear Algebra, Calculus, Probability)',
          'B.Tech / B.E. / B.Sc. in Computer Science, AI & Data Science, or strong self-taught GitHub portfolio',
          'Proficiency in Python, PyTorch/Scikit-Learn, and API deployment',
        ],
        technicalSkills: ['Python', 'Linear Algebra & Probability', 'Data Structures & Algorithms', 'Machine Learning', 'Deep Learning & LLMs', 'Git & GitHub'],
        softSkills: ['Structured Problem Decomposition', 'Technical Writing', 'Experimentation Mindset', 'Team Collaboration'],
        futurePossibilities: ['Applied AI Architect', 'ML Systems Lead', 'AI Product Founder', 'Research Engineer'],
        alternativeOptions: ['Machine Learning Engineer', 'Data Scientist', 'Backend Systems Engineer'],
        source: 'fallback',
      },
      {
        id: 'career-data-scientist',
        title: 'Data Scientist',
        matchScore: 88,
        summary:
          'Extract actionable insights from complex datasets using statistics, predictive modeling, and clear visual storytelling.',
        whyThisCareer: `Because you enjoy analytical thinking and subjects like ${input.favouriteSubjects[0] || 'Mathematics'}, Data Science offers a structured bridge between statistical reasoning and real-world business decisions.`,
        requiredQualifications: [
          'Degree or specialization in Data Science, Statistics, Mathematics, or Computer Science',
          'Fluency in SQL, Python (Pandas/NumPy), and statistical hypothesis testing',
        ],
        technicalSkills: ['Python & Pandas', 'SQL', 'Statistics & Probability', 'Data Visualization', 'Predictive Modeling'],
        softSkills: ['Critical Thinking', 'Stakeholder Storytelling', 'Domain Curiosity'],
        futurePossibilities: ['Lead Decision Scientist', 'Analytics Director', 'Quantitative Strategist'],
        alternativeOptions: ['Business Intelligence Analyst', 'Quantitative Analyst', 'MLOps Analyst'],
        source: 'fallback',
      },
      {
        id: 'career-fullstack-engineer',
        title: 'Full-Stack Software Engineer',
        matchScore: 84,
        summary:
          'Architect and ship end-to-end web and cloud applications from responsive user interfaces down to APIs and databases.',
        whyThisCareer: `Your ${input.workStyle || 'builder'} inclination makes Full-Stack Engineering an ideal high-demand foundation where you can ship tangible software products quickly while integrating AI capabilities.`,
        requiredQualifications: [
          'Bachelor’s in CS/IT or equivalent project portfolio',
          'Mastery of TypeScript/JavaScript, React, backend APIs, and relational/NoSQL databases',
        ],
        technicalSkills: ['TypeScript & React', 'Node.js / Express', 'REST APIs', 'Databases & SQL', 'Cloud Deployment'],
        softSkills: ['Product Empathy', 'Debugging Resilience', 'Async Communication'],
        futurePossibilities: ['Staff Software Engineer', 'AI Product Engineer', 'Technical Lead / CTO'],
        alternativeOptions: ['Frontend Architect', 'Cloud DevOps Engineer', 'Mobile App Developer'],
        source: 'fallback',
      },
    ];
  }

  return [
    {
      id: 'career-product-builder',
      title: 'Product & UX Engineer',
      matchScore: 91,
      summary:
        'Bridge human-centered design and modern frontend engineering to craft intuitive digital tools people love using.',
      whyThisCareer: `Your combination of ${input.interests.slice(0, 2).join(' and ') || 'creative problem-solving'} fits a hybrid design-and-engineering track where empathy and technical craft reinforce each other.`,
      requiredQualifications: [
        'B.Des / B.Tech / B.Sc. or multidisciplinary portfolio',
        'UI systems design + React/TypeScript prototyping skills',
      ],
      technicalSkills: ['UI/UX Prototyping', 'HTML/CSS & Tailwind', 'React & TypeScript', 'User Research', 'Design Systems'],
      softSkills: ['Visual Storytelling', 'User Empathy', 'Cross-Functional Communication'],
      futurePossibilities: ['Design Engineer Lead', 'Head of Product Design', 'Founder'],
      alternativeOptions: ['Product Manager', 'Creative Technologist', 'Frontend Engineer'],
      source: 'fallback',
    },
    {
      id: 'career-ai-product-analyst',
      title: 'AI Product & Strategy Analyst',
      matchScore: 85,
      summary:
        'Evaluate emerging technologies, define product roadmaps, and guide engineering teams toward high-impact user solutions.',
      whyThisCareer: `Suited for students who enjoy connecting big-picture strategy with technology trends without focusing solely on low-level code.`,
      requiredQualifications: [
        'Undergraduate degree in Engineering, Economics, or Management',
        'Data literacy (SQL, spreadsheets) and product teardown portfolio',
      ],
      technicalSkills: ['Product Analytics', 'SQL Basics', 'AI Workflow Design', 'Wireframing', 'Market Research'],
      softSkills: ['Strategic Thinking', 'Persuasive Writing', 'Prioritization'],
      futurePossibilities: ['Associate Product Manager', 'Growth Lead', 'Venture Analyst'],
      alternativeOptions: ['Management Consultant', 'Technical Program Manager'],
      source: 'fallback',
    },
    {
      id: 'career-cybersecurity-analyst',
      title: 'Cybersecurity Analyst',
      matchScore: 80,
      summary:
        'Protect systems, networks, and applications by analyzing vulnerabilities, threat patterns, and defensive architectures.',
      whyThisCareer: `Ideal if you enjoy investigative puzzles, logical deduction, and safeguarding digital infrastructure.`,
      requiredQualifications: [
        'Computer Science / IT fundamentals & networking certification (CompTIA Security+)',
        'Hands-on practice in Linux, networking, and capture-the-flag labs',
      ],
      technicalSkills: ['Networking & TCP/IP', 'Linux CLI', 'Python Scripting', 'Web Security Fundamentals'],
      softSkills: ['Attention to Detail', 'Ethical Judgment', 'Incident Calmness'],
      futurePossibilities: ['Security Architect', 'Red Team Specialist', 'CISO'],
      alternativeOptions: ['Cloud Infrastructure Engineer', 'Site Reliability Engineer'],
      source: 'fallback',
    },
  ];
}

export function createFallbackRoadmap(careerTitle: string): RoadmapMilestone[] {
  if (/ai|machine learning|data/i.test(careerTitle)) {
    return [
      {
        id: 'ms-1',
        stageNumber: 1,
        title: 'Build Programming Fundamentals',
        description: 'Master variables, control flow, functions, modular thinking, and version control with Git.',
        skillsRequired: ['Problem Decomposition', 'Programming Logic', 'Git & Terminal'],
        estimatedDuration: '3 weeks',
        recommendedResources: [
          { title: 'CS50x Introduction to Computer Science', provider: 'Harvard / edX', url: 'https://cs50.harvard.edu/x/', type: 'Course' },
          { title: 'Git Official Documentation', provider: 'Git SCM', url: 'https://git-scm.com/doc', type: 'Documentation' },
        ],
        practicalTasks: ['Solve 15 logic warmups', 'Initialize your first GitHub repository with a clean README'],
        completed: true,
      },
      {
        id: 'ms-2',
        stageNumber: 2,
        title: 'Learn Python & Core Mathematics',
        description: 'Build fluency in Python syntax, NumPy arrays, vectors, matrices, derivatives, and probability distributions.',
        skillsRequired: ['Python 3', 'Linear Algebra', 'Probability & Statistics', 'Calculus Basics'],
        estimatedDuration: '4 weeks',
        recommendedResources: [
          { title: 'Official Python Tutorial', provider: 'Python.org', url: 'https://docs.python.org/3/tutorial/', type: 'Documentation' },
          { title: 'Linear Algebra & Calculus', provider: 'Khan Academy', url: 'https://www.khanacademy.org/math/linear-algebra', type: 'Course' },
        ],
        practicalTasks: ['Build a CLI matrix calculator in Python', 'Complete 10 NumPy array indexing exercises'],
        completed: true,
      },
      {
        id: 'ms-3',
        stageNumber: 3,
        title: 'Study Data Structures & Algorithms',
        description: 'Learn arrays, hash maps, trees, graphs, recursion, and time/space complexity for technical interviews.',
        skillsRequired: ['Arrays & Hashing', 'Trees & Graphs', 'Big-O Complexity'],
        estimatedDuration: '5 weeks',
        recommendedResources: [
          { title: 'NeetCode Roadmap', provider: 'NeetCode', url: 'https://neetcode.io/roadmap', type: 'Practice' },
          { title: 'Visualizing Algorithms & Data Structures', provider: 'VisuAlgo', url: 'https://visualgo.net/en', type: 'Documentation' },
        ],
        practicalTasks: ['Solve 25 Easy/Medium problems across Arrays, Stacks, and BFS/DFS'],
        completed: false,
      },
      {
        id: 'ms-4',
        stageNumber: 4,
        title: 'Learn Machine Learning Fundamentals',
        description: 'Understand supervised vs. unsupervised learning, regression, decision trees, cross-validation, and Scikit-Learn.',
        skillsRequired: ['Pandas', 'Scikit-Learn', 'Model Evaluation', 'Feature Engineering'],
        estimatedDuration: '5 weeks',
        recommendedResources: [
          { title: 'Intro to Machine Learning', provider: 'Kaggle Learn', url: 'https://www.kaggle.com/learn/intro-to-machine-learning', type: 'Course' },
          { title: 'Scikit-Learn User Guide', provider: 'Scikit-Learn', url: 'https://scikit-learn.org/stable/user_guide.html', type: 'Documentation' },
        ],
        practicalTasks: ['Train a house-price predictor and evaluate RMSE on validation splits'],
        completed: false,
      },
      {
        id: 'ms-5',
        stageNumber: 5,
        title: 'Build Practical AI & Deep Learning Projects',
        description: 'Move into PyTorch neural networks, embeddings, and applied LLM workflows with clean web interfaces.',
        skillsRequired: ['PyTorch', 'LLM Prompting & RAG', 'FastAPI / Express'],
        estimatedDuration: '6 weeks',
        recommendedResources: [
          { title: 'Practical Deep Learning for Coders', provider: 'fast.ai', url: 'https://course.fast.ai/', type: 'Course' },
          { title: 'Hugging Face NLP Course', provider: 'Hugging Face', url: 'https://huggingface.co/learn/nlp-course', type: 'Course' },
        ],
        practicalTasks: ['Deploy a study-notes Q&A semantic search prototype', 'Publish live demo + architecture diagram'],
        completed: false,
      },
      {
        id: 'ms-6',
        stageNumber: 6,
        title: 'Participate in Hackathons & Buildathons',
        description: 'Ship working prototypes under 24–48 hour deadlines and learn rapid scoping, pitching, and teamwork.',
        skillsRequired: ['Rapid Prototyping', 'Demo Pitching', 'Team Git Workflows'],
        estimatedDuration: 'Ongoing (2 events)',
        recommendedResources: [
          { title: 'Major League Hacking Season Events', provider: 'MLH', url: 'https://mlh.io/seasons/2026/events', type: 'Practice' },
          { title: 'Devpost Active Hackathons', provider: 'Devpost', url: 'https://devpost.com/hackathons', type: 'Practice' },
        ],
        practicalTasks: ['Form a 3-person team and submit 1 working AI prototype to a weekend hackathon'],
        completed: false,
      },
      {
        id: 'ms-7',
        stageNumber: 7,
        title: 'Build a Standout GitHub Portfolio',
        description: 'Curate 3–4 documented repositories with architecture diagrams, benchmarks, tests, and live deployment links.',
        skillsRequired: ['Technical Documentation', 'Clean Code', 'Unit Testing'],
        estimatedDuration: '2 weeks',
        recommendedResources: [
          { title: 'AI Engineer Roadmap Reference', provider: 'roadmap.sh', url: 'https://roadmap.sh/ai-data-scientist', type: 'Documentation' },
        ],
        practicalTasks: ['Write clear problem/solution/benchmark READMEs for top 3 repos', 'Create a concise GitHub profile README'],
        completed: false,
      },
      {
        id: 'ms-8',
        stageNumber: 8,
        title: 'Apply for Internships & Open-Source Programs',
        description: 'Target early engineering internships, research assistantships, and open-source fellowships with tailored proof-of-work.',
        skillsRequired: ['Resume Crafting', 'Cold Outreach', 'Open-Source PRs'],
        estimatedDuration: '4 weeks',
        recommendedResources: [
          { title: 'Google Summer of Code Guide', provider: 'Google Open Source', url: 'https://summerofcode.withgoogle.com/', type: 'Documentation' },
        ],
        practicalTasks: ['Submit 2 meaningful open-source pull requests', 'Apply to 15 curated internships with project demos'],
        completed: false,
      },
      {
        id: 'ms-9',
        stageNumber: 9,
        title: 'Prepare for Technical & ML Interviews',
        description: 'Practice coding rounds, ML system design trade-offs, and behavioral storytelling using your project portfolio.',
        skillsRequired: ['Coding Interviews', 'ML System Design', 'STAR Storytelling'],
        estimatedDuration: '4 weeks',
        recommendedResources: [
          { title: 'Tech Interview Handbook', provider: 'Tech Interview Handbook', url: 'https://www.techinterviewhandbook.org/', type: 'Documentation' },
        ],
        practicalTasks: ['Complete 5 timed mock interviews', 'Write 1-page architecture notes for your flagship project'],
        completed: false,
      },
      {
        id: 'ms-10',
        stageNumber: 10,
        title: 'Apply for Entry-Level AI Engineer Roles',
        description: 'Transition from internships to full-time AI / ML engineering roles with a verified portfolio and referral strategy.',
        skillsRequired: ['Role Targeting', 'Portfolio Walkthroughs', 'Offer Evaluation'],
        estimatedDuration: '4–8 weeks',
        recommendedResources: [
          { title: 'roadmap.sh Software & AI Career Guides', provider: 'roadmap.sh', url: 'https://roadmap.sh/', type: 'Documentation' },
        ],
        practicalTasks: ['Publish a capstone case study blog post', 'Complete final round interview prep checklist'],
        completed: false,
      },
    ];
  }

  return Array.from({ length: 10 }, (_, idx) => ({
    id: `ms-gen-${idx + 1}`,
    stageNumber: idx + 1,
    title: [
      'Core Domain Foundations',
      'Essential Technical Toolkit',
      'Structured Problem Solving',
      'Applied Intermediate Concepts',
      'Build First Portfolio Project',
      'Participate in Competitions & Hackathons',
      'Publish Public Proof-of-Work Portfolio',
      'Apply for Early Internships',
      'Interview & Case Study Preparation',
      'Target Entry-Level Roles',
    ][idx],
    description: `Stage ${idx + 1} milestone tailored for ${careerTitle}, building progressive mastery from fundamentals to job readiness.`,
    skillsRequired: [`${careerTitle} Core ${idx + 1}`, 'Problem Solving', 'Communication'],
    estimatedDuration: `${3 + (idx % 3)} weeks`,
    recommendedResources: [
      { title: 'roadmap.sh Career Guides', provider: 'roadmap.sh', url: 'https://roadmap.sh/', type: 'Documentation' },
      { title: 'freeCodeCamp Open Curriculum', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/', type: 'Course' },
    ],
    practicalTasks: [`Complete Stage ${idx + 1} practical deliverable for ${careerTitle}`],
    completed: idx < 1,
  }));
}

export function createFallbackLearning(careerTitle: string): {
  missingSkills: string[];
  resources: LearningResource[];
  weeklySchedule: StudyDayPlan[];
} {
  const isAI = /ai|machine learning|data/i.test(careerTitle);
  if (isAI) {
    return {
      missingSkills: ['Data Structures & Algorithms', 'Probability & Linear Algebra', 'Scikit-Learn & PyTorch', 'Model Evaluation & Deployment'],
      resources: [
        {
          id: 'lr-1',
          title: 'CS50’s Introduction to Programming with Python',
          provider: 'Harvard University',
          type: 'Course',
          url: 'https://cs50.harvard.edu/python/',
          skillTarget: 'Python Fundamentals',
          duration: '10 hours',
          level: 'Beginner',
          completed: true,
        },
        {
          id: 'lr-2',
          title: 'Essence of Linear Algebra (3Blue1Brown)',
          provider: '3Blue1Brown / YouTube',
          type: 'Video',
          url: 'https://www.3blue1brown.com/topics/linear-algebra',
          skillTarget: 'Linear Algebra',
          duration: '3.5 hours',
          level: 'Beginner',
          completed: true,
        },
        {
          id: 'lr-3',
          title: 'Kaggle Python & Pandas Micro-Courses',
          provider: 'Kaggle Learn',
          type: 'Certification',
          url: 'https://www.kaggle.com/learn/pandas',
          skillTarget: 'Data Manipulation',
          duration: '4 hours',
          level: 'Beginner',
          completed: false,
        },
        {
          id: 'lr-4',
          title: 'NeetCode 150 Coding Practice',
          provider: 'NeetCode',
          type: 'Practice',
          url: 'https://neetcode.io/practice',
          skillTarget: 'Data Structures & Algorithms',
          duration: 'Ongoing',
          level: 'Intermediate',
          completed: false,
        },
        {
          id: 'lr-5',
          title: 'PyTorch Official 60-Minute Blitz',
          provider: 'PyTorch.org',
          type: 'Documentation',
          url: 'https://pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html',
          skillTarget: 'Deep Learning',
          duration: '2 hours',
          level: 'Intermediate',
          completed: false,
        },
        {
          id: 'lr-6',
          title: 'Machine Learning Exercises & Notebooks',
          provider: 'Google ML Crash Course',
          type: 'Exercise',
          url: 'https://developers.google.com/machine-learning/crash-course',
          skillTarget: 'Machine Learning Fundamentals',
          duration: '15 hours',
          level: 'Beginner',
          completed: false,
        },
      ],
      weeklySchedule: [
        { day: 'Mon', focus: 'Python & NumPy', duration: '90 min', task: 'Vector operations and list comprehensions', completed: true },
        { day: 'Tue', focus: 'Mathematics for AI', duration: '60 min', task: 'Matrix multiplication & dot-product intuition', completed: true },
        { day: 'Wed', focus: 'DSA Practice', duration: '75 min', task: 'Solve 3 array & hash map coding problems', completed: false },
        { day: 'Thu', focus: 'ML Concepts', duration: '90 min', task: 'Linear regression & train/validation split lab', completed: false },
        { day: 'Fri', focus: 'Project Sprint', duration: '120 min', task: 'Build & commit data pipeline module to GitHub', completed: false },
        { day: 'Sat', focus: 'Hackathon Prep', duration: '90 min', task: 'Review active hackathons & draft problem pitch', completed: false },
        { day: 'Sun', focus: 'Weekly Review', duration: '45 min', task: 'Audit weak topics & adjust next week milestones', completed: false },
      ],
    };
  }

  return {
    missingSkills: ['Core System Architecture', 'Portfolio Case Studies', 'Technical Interview Practice'],
    resources: [
      {
        id: 'lr-gen-1',
        title: 'freeCodeCamp Full Curriculum',
        provider: 'freeCodeCamp',
        type: 'Course',
        url: 'https://www.freecodecamp.org/learn/',
        skillTarget: 'Core Engineering',
        duration: 'Self-Paced',
        level: 'Beginner',
        completed: true,
      },
      {
        id: 'lr-gen-2',
        title: 'MDN Web Docs Learning Area',
        provider: 'MDN',
        type: 'Documentation',
        url: 'https://developer.mozilla.org/en-US/docs/Learn',
        skillTarget: 'Web Standards',
        duration: '8 hours',
        level: 'Beginner',
        completed: false,
      },
      {
        id: 'lr-gen-3',
        title: 'roadmap.sh Interactive Skill Trees',
        provider: 'roadmap.sh',
        type: 'Practice',
        url: 'https://roadmap.sh/',
        skillTarget: careerTitle,
        duration: 'Ongoing',
        level: 'Intermediate',
        completed: false,
      },
    ],
    weeklySchedule: [
      { day: 'Mon', focus: 'Core Theory', duration: '60 min', task: 'Read documentation & summarize notes', completed: true },
      { day: 'Tue', focus: 'Guided Drills', duration: '75 min', task: 'Complete 4 structured exercises', completed: false },
      { day: 'Wed', focus: 'Skill Gap Study', duration: '60 min', task: 'Deep dive into weakest domain skill', completed: false },
      { day: 'Thu', focus: 'Hands-on Build', duration: '90 min', task: 'Implement feature milestone in portfolio project', completed: false },
      { day: 'Fri', focus: 'GitHub Push', duration: '60 min', task: 'Document progress and refactor code', completed: false },
      { day: 'Sat', focus: 'Community & Events', duration: '60 min', task: 'Explore workshops and buildathons', completed: false },
      { day: 'Sun', focus: 'Review', duration: '30 min', task: 'Reflect on progress and set targets', completed: false },
    ],
  };
}

export function createFallbackProjects(careerTitle: string): ProjectIdea[] {
  if (/ai|machine learning|data/i.test(careerTitle)) {
    return [
      {
        id: 'proj-1',
        title: 'Smart Study Notes Summarizer & Quiz Generator',
        problemStatement:
          'High school and college students struggle to turn dense textbook chapters into active-recall practice questions.',
        description:
          'A Python + clean web app that extracts key concepts from pasted study notes, generates structured flashcards, and quizzes the student with instant feedback.',
        technologies: ['Python', 'TF-IDF / Embeddings', 'FastAPI or Express', 'React'],
        difficulty: 'Beginner',
        steps: [
          'Build a clean text preprocessing & sentence chunking script in Python.',
          'Implement keyword extraction and similarity scoring to identify core concepts.',
          'Create an API endpoint returning structured summary + 5 quiz questions.',
          'Build a minimal quiz UI and track user accuracy.',
          'Document architecture and sample outputs in a polished GitHub README.',
        ],
        expectedOutcome: 'Working interactive study tool deployed online with clear accuracy evaluation notes.',
        githubSuggestions: [
          'Include a before/after example screenshot in README.md',
          'Add a /docs folder with architecture diagram and sample dataset',
          'Tag repo with python, nlp, education-tech, career-portfolio',
        ],
        status: 'In Progress',
        completedSteps: [0, 1],
      },
      {
        id: 'proj-2',
        title: 'Campus Placement & Internship Readiness Predictor',
        problemStatement:
          'Students lack transparent feedback on which skills most improve their probability of clearing technical screening.',
        description:
          'An end-to-end Scikit-Learn tabular ML pipeline trained on synthetic/open student skill metrics with SHAP feature-importance explanations.',
        technologies: ['Python', 'Pandas', 'Scikit-Learn', 'SHAP', 'Streamlit'],
        difficulty: 'Intermediate',
        steps: [
          'Clean and explore student skill & project dataset in a Jupyter notebook.',
          'Compare Logistic Regression, Random Forest, and Gradient Boosting using cross-validation.',
          'Add SHAP explainability plots showing top skill drivers.',
          'Package inference pipeline into an interactive web dashboard.',
        ],
        expectedOutcome: 'Explainable ML classifier with documented F1/ROC-AUC metrics and live demo.',
        githubSuggestions: [
          'Commit reproducible requirements.txt and train/eval scripts separately',
          'Write a crisp model card explaining dataset limits and fairness checks',
        ],
        status: 'Saved',
        completedSteps: [],
      },
      {
        id: 'proj-3',
        title: 'Multi-Agent Research Paper Assistant with Citations',
        problemStatement:
          'Beginners find academic ML papers intimidating and waste hours locating definitions and baseline comparisons.',
        description:
          'A retrieval-augmented pipeline that indexes arXiv PDFs into vector chunks, extracts methodology tables, and answers questions with page-level citations.',
        technologies: ['Python', 'Vector Embeddings', 'PyTorch / Transformers', 'TypeScript'],
        difficulty: 'Advanced',
        steps: [
          'Parse PDF sections cleanly with chunk overlap and metadata.',
          'Index embeddings and implement hybrid BM25 + semantic retrieval.',
          'Evaluate citation faithfulness on 20 benchmark questions.',
          'Deploy streaming citation UI with latency logging.',
        ],
        expectedOutcome: 'Production-grade RAG system demonstrating retrieval evaluation and latency optimization.',
        githubSuggestions: [
          'Publish an evaluation benchmark table (Recall@5, faithfulness score)',
          'Record a 90-second walkthrough GIF for the repository header',
        ],
        status: 'Recommended',
        completedSteps: [],
      },
    ];
  }

  return [
    {
      id: 'proj-gen-1',
      title: `${careerTitle} Starter Portfolio Tracker`,
      problemStatement: 'Students need a structured way to showcase verified learning milestones and projects.',
      description: `A clean beginner-friendly web project tailored to ${careerTitle} fundamentals with interactive filtering and documentation.`,
      technologies: ['TypeScript', 'React', 'Tailwind CSS', 'GitHub Pages'],
      difficulty: 'Beginner',
      steps: [
        'Define user problem and wireframe 3 core screens.',
        'Build modular components with responsive layout.',
        'Add local persistence and clean empty/error states.',
        'Deploy and write a case-study README.',
      ],
      expectedOutcome: 'Live portfolio project demonstrating clean engineering habits.',
      githubSuggestions: ['Add live demo URL in repository description', 'Include setup instructions and screenshots'],
      status: 'In Progress',
      completedSteps: [0],
    },
    {
      id: 'proj-gen-2',
      title: `Automated ${careerTitle} Workflow Tool`,
      problemStatement: 'Manual repetitive workflows slow down early learners and teams.',
      description: `An intermediate full-stack application automating core analysis and reporting tasks in ${careerTitle}.`,
      technologies: ['TypeScript', 'Node.js', 'REST API', 'Charts'],
      difficulty: 'Intermediate',
      steps: [
        'Design API contract and data schema.',
        'Implement server validation and persistence.',
        'Create interactive analytics view and export.',
      ],
      expectedOutcome: 'Full-stack project ready for internship interviews.',
      githubSuggestions: ['Include API endpoint documentation', 'Add sample seed data script'],
      status: 'Recommended',
      completedSteps: [],
    },
    {
      id: 'proj-gen-3',
      title: `Scalable ${careerTitle} Capstone System`,
      problemStatement: 'Demonstrating production readiness requires testing, performance awareness, and architecture clarity.',
      description: `An advanced capstone integrating real-time state, structured evaluation, and polished deployment for ${careerTitle}.`,
      technologies: ['TypeScript', 'Cloud APIs', 'Automated Testing', 'Docker'],
      difficulty: 'Advanced',
      steps: [
        'Architect modular services with clear separation of concerns.',
        'Write integration tests and error-recovery paths.',
        'Benchmark and document trade-offs.',
      ],
      expectedOutcome: 'Flagship capstone suitable for entry-level engineering interviews.',
      githubSuggestions: ['Include architectural decision records (ADRs)', 'Add CI workflow badge'],
      status: 'Recommended',
      completedSteps: [],
    },
  ];
}

export function createFallbackWeeklyPlan(careerTitle: string): WeeklyActionItem[] {
  return [
    {
      id: 'wa-mon',
      day: 'Monday',
      title: `Complete ${/ai/i.test(careerTitle) ? 'Python & math' : 'core domain'} fundamentals block`,
      detail: 'Finish 1 structured lesson and write concise revision notes in your notebook.',
      category: 'Learning',
      completed: true,
    },
    {
      id: 'wa-tue',
      day: 'Tuesday',
      title: 'Practice 5 structured coding / problem-solving drills',
      detail: 'Focus on clean logic, edge cases, and explaining your approach aloud.',
      category: 'Practice',
      completed: true,
    },
    {
      id: 'wa-wed',
      day: 'Wednesday',
      title: 'Learn data handling & core analytical concepts',
      detail: 'Work through a guided notebook or documentation lab for 60 minutes.',
      category: 'Learning',
      completed: false,
    },
    {
      id: 'wa-thu',
      day: 'Thursday',
      title: 'Advance your active portfolio mini-project',
      detail: 'Complete the next unchecked development step in Project Builder.',
      category: 'Project',
      completed: false,
    },
    {
      id: 'wa-fri',
      day: 'Friday',
      title: 'Upload your progress & README updates to GitHub',
      detail: 'Make clean, descriptive commits showing what you built and learned this week.',
      category: 'Portfolio',
      completed: false,
    },
    {
      id: 'wa-sat',
      day: 'Saturday',
      title: 'Explore relevant hackathons & student competitions',
      detail: 'Bookmark 2 upcoming opportunities and check team/eligibility requirements.',
      category: 'Opportunities',
      completed: false,
    },
    {
      id: 'wa-sun',
      day: 'Sunday',
      title: 'Review your progress and plan next week',
      detail: 'Check off completed milestones and ask your AI Career Agent for next week’s priority.',
      category: 'Review',
      completed: false,
    },
  ];
}

export function createRahulDemoState(): CareerOSState {
  const rahulInput: AssessmentInput = {
    name: 'Rahul',
    educationLevel: 'Intermediate / Class 12',
    stream: 'MPC (Mathematics, Physics, Chemistry)',
    favouriteSubjects: ['Mathematics', 'Computer Science', 'Physics'],
    interests: ['Technology', 'Mathematics', 'Problem-Solving', 'Artificial Intelligence'],
    strongestSkills: ['Analytical Thinking', 'Python Basics', 'Logical Reasoning'],
    hobbies: ['Chess', 'Building Logic Puzzles', 'Exploring Tech Videos'],
    workStyle: 'Research & Deep Problem Solving',
    ambition: 'AI Engineer',
    exploreAreas: ['Machine Learning', 'LLM Applications', 'Competitive Coding'],
  };

  return {
    profile: {
      id: 'rahul-demo',
      name: 'Rahul',
      avatarUrl: '/src/assets/images/avatar_rahul_student_1796287998692.jpg',
      educationLevel: 'Intermediate / Class 12',
      stream: 'MPC (Mathematics, Physics, Chemistry)',
      favouriteSubjects: rahulInput.favouriteSubjects,
      interests: rahulInput.interests,
      strongestSkills: rahulInput.strongestSkills,
      hobbies: rahulInput.hobbies,
      workStyle: rahulInput.workStyle,
      ambition: 'AI Engineer',
      exploreAreas: rahulInput.exploreAreas,
      targetCareer: 'AI Engineer',
      streakDays: 6,
      completedLessonIds: ['lr-1', 'lr-2'],
      acquiredSkills: ['Analytical Thinking', 'Python Basics', 'Git & GitHub Basics', 'Linear Algebra Intro'],
      bookmarkedOpportunityIds: ['opp-sih', 'opp-kaggle-comp'],
      isDemoProfile: true,
    },
    assessmentCompleted: true,
    careerRecommendations: createFallbackRecommendations(rahulInput),
    roadmap: createFallbackRoadmap('AI Engineer'),
    missingSkills: ['Data Structures & Algorithms', 'Probability & Statistics', 'Scikit-Learn & PyTorch', 'Applied ML Deployment'],
    learningResources: createFallbackLearning('AI Engineer').resources,
    weeklySchedule: createFallbackLearning('AI Engineer').weeklySchedule,
    projects: createFallbackProjects('AI Engineer'),
    weeklyActionPlan: createFallbackWeeklyPlan('AI Engineer'),
    chatHistory: [
      {
        id: 'msg-welcome',
        role: 'assistant',
        content:
          "Welcome back, Rahul! You've completed Stages 1 and 2 of your AI Engineer roadmap and kept a 6-day streak. Your highest-leverage next step is Stage 3: building fluency in Data Structures & Algorithms while finishing step 3 of your Smart Study Notes Summarizer project.",
        timestamp: new Date().toISOString(),
        source: 'fallback',
        recommendedAction: {
          label: 'Open My Roadmap',
          view: 'roadmap',
        },
      },
    ],
    aiNextRecommendation:
      'Complete Stage 3 (Data Structures & Algorithms) practice drills and finish the API endpoint step in your Smart Study Notes Summarizer project.',
    lastUpdated: new Date().toISOString(),
    dataSources: {
      discovery: 'fallback',
      roadmap: 'fallback',
      learning: 'fallback',
      projects: 'fallback',
      weeklyPlan: 'fallback',
    },
  };
}
