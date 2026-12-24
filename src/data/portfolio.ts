export type ProjectCategory = 'all' | 'fullstack-ai' | 'infrastructure';

export interface TraceStep {
  id: string;
  stage: string;
  detail: string;
  tag: 'input' | 'process' | 'fallback' | 'output';
}

export interface InspectorScenario {
  id: string;
  filename: string;
  label: string;
  summary: string;
  code: { line: number; text: string; tone?: 'comment' | 'key' | 'accent' | 'plain' }[];
  trace: TraceStep[];
}

export interface ProjectFeatureStatus {
  label: string;
  status: 'implemented' | 'planned';
  detail: string;
}

export interface ArchitectureNode {
  title: string;
  role: string;
}

export interface Project {
  id: 'twiggy-genie' | 'llm-fallback-gateway' | 'mockmate-ai';
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  yearNote: string;
  summary: string;
  problem: string;
  solution: string;
  challenges: string[];
  highlights: string[];
  tech: string[];
  architecture: ArchitectureNode[];
  featureRoadmap?: ProjectFeatureStatus[];
  liveUrl?: string;
  githubUrl: string;
  githubLabel: string;
  image?: string;
  imageAlt?: string;
  honestNote?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
  relatedProjectIds: Project['id'][];
}

export const PROFILE = {
  name: 'Mohd Zaid',
  role: 'Full-Stack Developer · AI Engineer',
  headline: 'Building intelligent products with AI.',
  intro:
    'I build scalable web applications, AI-powered products and backend systems that solve real-world problems.',
  email: '90zaidtech32@gmail.com',
  github: 'https://github.com/GitZaidHub',
  linkedin: 'https://www.linkedin.com/in/mohd-zaid-9121ab268/',
  education: {
    degree: 'Bachelor of Technology (B.Tech) in Computer Science',
    graduation: 'Graduating 2026',
    focus: 'Full-stack engineering, backend architecture, databases, and applied AI systems.',
  },
  experience: {
    role: 'Frontend Development Intern',
    company: 'Rannlab Technologies Pvt. Ltd.',
    period: 'February 2025 – April 2025',
    bullets: [
      'Developed 10+ reusable React.js and Material UI components to standardize interface patterns across screens.',
      'Built 5 responsive CRUD interfaces integrated directly with production REST APIs.',
      'Implemented data tables with server-side filtering, pagination, and search for smooth large-dataset workflows.',
      'Collaborated with engineers using Git, GitHub pull requests, and Agile sprint workflows.',
    ],
  },
  aboutParagraphs: [
    "I'm a B.Tech Computer Science graduate (2026) focused on building full-stack products that bridge reliable backend engineering with practical AI workflows.",
    'During my frontend development internship at Rannlab Technologies, I worked inside a collaborative engineering team delivering reusable React.js and Material UI components, REST-integrated CRUD modules, and server-driven data tables.',
    'Beyond the interface layer, I enjoy designing backend architectures, PostgreSQL and MongoDB data models, API reliability patterns, and LLM integrations using tools like Gemini API, Groq, and the Model Context Protocol (MCP).',
  ],
};

export const QUICK_FACTS = [
  { label: 'Education', value: 'B.Tech CS (2026)' },
  { label: 'UI Components Built', value: '10+ Reusable' },
  { label: 'REST CRUD Modules', value: '5 Interfaces' },
  { label: 'Core Focus', value: 'Full-Stack & AI' },
];

export const INSPECTOR_SCENARIOS: InspectorScenario[] = [
  {
    id: 'twiggy',
    filename: 'twiggy-genie.ts',
    label: 'Twiggy-Genie',
    summary: 'Conversational food discovery routed through MCP tools & PostgreSQL.',
    code: [
      { line: 1, text: "const intent = await parseUserIntent(message);", tone: 'plain' },
      { line: 2, text: "const result = await mcpClient.callTool('search_menu', {", tone: 'accent' },
      { line: 3, text: "  dietary: userPrefs.dietary,", tone: 'key' },
      { line: 4, text: "  query: intent.dishQuery,", tone: 'key' },
      { line: 5, text: "});", tone: 'plain' },
      { line: 6, text: "await evalHarness.recordIntentAccuracy(intent);", tone: 'plain' },
      { line: 7, text: "return formatCommerceResponse(result.items);", tone: 'accent' },
    ],
    trace: [
      { id: 't1', stage: 'User Prompt', detail: 'High-protein vegetarian dinner near me', tag: 'input' },
      { id: 't2', stage: 'Intent Parser', detail: 'Extracts dish category, dietary filter, and order action', tag: 'process' },
      { id: 't3', stage: 'MCP Tool Call', detail: 'Queries restaurant & menu records backed by PostgreSQL', tag: 'process' },
      { id: 't4', stage: 'Response & Eval', detail: 'Returns curated options and logs intent accuracy test case', tag: 'output' },
    ],
  },
  {
    id: 'gateway',
    filename: 'fallback-router.ts',
    label: 'Fallback Gateway',
    summary: 'Multi-provider LLM routing with automatic failover on upstream errors.',
    code: [
      { line: 1, text: "for (const provider of orderedProviders) {", tone: 'plain' },
      { line: 2, text: "  try {", tone: 'plain' },
      { line: 3, text: "    return await dispatchWithRetry(provider, payload);", tone: 'accent' },
      { line: 4, text: "  } catch (err) {", tone: 'plain' },
      { line: 5, text: "    logProviderFailure(provider.id, err.status);", tone: 'key' },
      { line: 6, text: "    if (!isRetryable(err)) throw err;", tone: 'plain' },
      { line: 7, text: "  }", tone: 'plain' },
      { line: 8, text: "}", tone: 'plain' },
    ],
    trace: [
      { id: 'g1', stage: 'Incoming Request', detail: 'POST /completions validated against rate-limit rules', tag: 'input' },
      { id: 'g2', stage: 'Primary Provider', detail: 'Simulated HTTP 429 / timeout error encountered', tag: 'fallback' },
      { id: 'g3', stage: 'Failover Triggered', detail: 'Routes payload to secondary LLM provider automatically', tag: 'process' },
      { id: 'g4', stage: 'Usage Logged', detail: 'Returns response and records failure & fallback event', tag: 'output' },
    ],
  },
  {
    id: 'mockmate',
    filename: 'mockmate-eval.ts',
    label: 'MockMate AI',
    summary: 'Role-tailored interview generation and Gemini answer evaluation.',
    code: [
      { line: 1, text: "const questions = await gemini.generateQuestions({", tone: 'accent' },
      { line: 2, text: "  role, skills, experienceLevel,", tone: 'key' },
      { line: 3, text: "});", tone: 'plain' },
      { line: 4, text: "const review = await gemini.evaluateAnswer({", tone: 'accent' },
      { line: 5, text: "  question, answer: candidateResponse,", tone: 'key' },
      { line: 6, text: "});", tone: 'plain' },
      { line: 7, text: "await AnswerModel.create({ ...review, sessionId });", tone: 'plain' },
    ],
    trace: [
      { id: 'm1', stage: 'Session Config', detail: 'Candidate sets role, target skills, and experience', tag: 'input' },
      { id: 'm2', stage: 'Question Gen', detail: 'Gemini API produces structured technical prompts', tag: 'process' },
      { id: 'm3', stage: 'Persist Response', detail: 'Saves candidate answer inside MongoDB session document', tag: 'process' },
      { id: 'm4', stage: 'AI Feedback', detail: 'Returns ratings, strengths, and concrete improvement notes', tag: 'output' },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'twiggy-genie',
    index: '01',
    title: 'Twiggy-Genie',
    subtitle: 'AI-powered food discovery and ordering assistant',
    category: 'fullstack-ai',
    categoryLabel: 'Full-Stack & AI',
    yearNote: 'Deployed Live',
    summary:
      'A conversational commerce assistant that helps users discover restaurants, search menus naturally, personalize dietary preferences, and manage orders through an MCP-integrated backend.',
    problem:
      'Traditional food ordering flows force users to dig through rigid filter panels and nested restaurant menus when they simply know what they are craving or what dietary preferences matter to them.',
    solution:
      'Built an interactive conversational assistant wired to a Model Context Protocol (MCP) server, commerce APIs, and PostgreSQL with Drizzle ORM. Alongside the product UI, an evaluation framework checks AI intent accuracy to catch misrouted queries before they hurt ordering flows.',
    challenges: [
      'Connecting natural-language prompts reliably to structured restaurant search and order-management actions via MCP tool definitions.',
      'Persisting authenticated user sessions and personalized food preferences consistently across conversational turns using PostgreSQL and Drizzle ORM.',
      'Designing a repeatable evaluation framework to test and inspect AI intent classification accuracy across varied user phrasing.',
    ],
    highlights: [
      'AI-powered conversational food discovery interface',
      'MCP server integration bridging LLM intents to backend tools',
      'Restaurant and menu search with commerce and order management APIs',
      'User authentication with personalized food preferences',
      'Evaluation framework for testing AI intent accuracy',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Drizzle ORM', 'MCP'],
    architecture: [
      { title: 'React + Vite Client', role: 'Chat UI, Auth & Orders' },
      { title: 'Node.js API Layer', role: 'Session & Commerce APIs' },
      { title: 'MCP Server', role: 'Structured Tool Calling' },
      { title: 'PostgreSQL + Drizzle', role: 'Menus, Users & History' },
    ],
    liveUrl: 'https://twiggy-genie-619z.onrender.com',
    githubUrl: 'https://github.com/GitZaidHub',
    githubLabel: 'GitHub Profile',
  },
  {
    id: 'llm-fallback-gateway',
    index: '02',
    title: 'LLM Fallback Gateway',
    subtitle: 'Resilient multi-provider AI routing & backend infrastructure',
    category: 'infrastructure',
    categoryLabel: 'AI Infrastructure',
    yearNote: 'Architecture & Core Build',
    summary:
      'A backend gateway architecture designed to protect AI applications from single-provider outages, rate limits, and transient API errors through automatic multi-provider failover.',
    problem:
      'Applications wired directly to a single LLM provider break whenever that upstream API returns rate-limit errors, latency spikes, or downtime—leaving user-facing features unavailable.',
    solution:
      'Designed a centralized routing gateway that decouples application requests from individual LLM vendors. Core routing, fallback switching, and error handling keep responses resilient while keeping planned observability enhancements clearly separated from completed pieces.',
    challenges: [
      'Distinguishing retryable upstream failures (rate limits, temporary timeouts) from non-retryable client validation errors.',
      'Normalizing request and response contracts across different LLM providers so callers remain provider-agnostic.',
      'Structuring rate limiting, retries, and usage logs without introducing unnecessary request overhead.',
    ],
    highlights: [
      'Multi-provider LLM routing behind a single interface',
      'Automatic provider fallback when an upstream API fails',
      'Error handling and retry mechanisms for transient failures',
      'Rate limiting and request management architecture',
      'API usage monitoring and logging roadmap',
    ],
    featureRoadmap: [
      {
        label: 'Multi-provider routing & unified interface',
        status: 'implemented',
        detail: 'Core design and request dispatch layer separating callers from vendor SDKs.',
      },
      {
        label: 'Automatic fallback & error handling',
        status: 'implemented',
        detail: 'Catches upstream provider errors and retries against configured fallback targets.',
      },
      {
        label: 'Retry mechanisms & request validation',
        status: 'implemented',
        detail: 'Guards routing calls with controlled retry paths and structured failure handling.',
      },
      {
        label: 'Distributed rate limiting & quota tiers',
        status: 'planned',
        detail: 'Planned shared limiter for multi-instance deployments and per-key request budgets.',
      },
      {
        label: 'Persistent usage analytics & monitoring dashboard',
        status: 'planned',
        detail: 'Planned visual log explorer tracking fallback triggers, errors, and provider usage trends.',
      },
    ],
    tech: ['Node.js', 'Express.js', 'TypeScript', 'REST APIs', 'LLM APIs', 'Groq', 'Gemini API'],
    architecture: [
      { title: 'Client Application', role: 'Single Gateway Endpoint' },
      { title: 'Request Guard', role: 'Validation & Rate Policy' },
      { title: 'Fallback Router', role: 'Retry & Failover Logic' },
      { title: 'LLM Providers', role: 'Primary -> Secondary API' },
    ],
    githubUrl: 'https://github.com/GitZaidHub',
    githubLabel: 'GitHub Profile',
    image: '/src/assets/images/project_llm_gateway_1798062030823.jpg',
    imageAlt: 'Isometric architectural visualization of multi-provider API routing redirecting cleanly around a blocked node',
    honestNote:
      'Active AI infrastructure project. Implemented core routing and fallback logic are explicitly distinguished from planned observability features below.',
  },
  {
    id: 'mockmate-ai',
    index: '03',
    title: 'MockMate AI',
    subtitle: 'AI-powered mock interview and candidate evaluation platform',
    category: 'fullstack-ai',
    categoryLabel: 'Full-Stack & AI',
    yearNote: 'Open Source on GitHub',
    summary:
      'An interactive interview preparation platform that generates role-specific questions with Gemini API, persists candidate responses in MongoDB, and delivers structured feedback and ratings.',
    problem:
      'Self-guided interview prep often lacks structure and honest critique. Static question banks do not adapt to a candidate’s target role, skill stack, or experience level—and rarely offer actionable feedback.',
    solution:
      'Built a full-stack Next.js, Node.js, and MongoDB application integrated with the Gemini API. Candidates configure their target profile, work through generated questions interactively, and receive personalized ratings and improvement guidance saved for review.',
    challenges: [
      'Prompting Gemini API consistently so generated questions match the selected role, skills, and experience level.',
      'Structuring AI evaluation prompts to produce clear, grounded ratings and actionable improvement suggestions.',
      'Modeling interview sessions, candidate responses, and generated evaluations cleanly in MongoDB.',
    ],
    highlights: [
      'Generates interview questions based on role, skills, and experience',
      'Integrated with Gemini API for dynamic prompts and evaluation',
      'Interactive interview session experience',
      'Stores candidate responses and session history in MongoDB',
      'Personalized feedback, ratings, and improvement suggestions',
    ],
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Gemini API', 'REST APIs', 'Prompt Engineering'],
    architecture: [
      { title: 'Next.js Frontend', role: 'Interactive Interview Flow' },
      { title: 'Node.js Backend', role: 'Session & Prompt Control' },
      { title: 'Gemini API', role: 'Question Gen & Evaluation' },
      { title: 'MongoDB', role: 'Responses & Feedback Store' },
    ],
    githubUrl: 'https://github.com/GitZaidHub/MockMate',
    githubLabel: 'View Repository',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive interfaces & reusable design systems',
    skills: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Material UI'],
    relatedProjectIds: ['twiggy-genie', 'mockmate-ai'],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'RESTful services, relational & document storage',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'MySQL', 'PostgreSQL'],
    relatedProjectIds: ['twiggy-genie', 'llm-fallback-gateway', 'mockmate-ai'],
  },
  {
    id: 'ai',
    title: 'AI & GenAI',
    subtitle: 'Tool-calling assistants, evaluation & model routing',
    skills: ['LLM APIs', 'Gemini API', 'Groq', 'Prompt Engineering', 'MCP'],
    relatedProjectIds: ['twiggy-genie', 'llm-fallback-gateway', 'mockmate-ai'],
  },
  {
    id: 'tools',
    title: 'Tools & Infrastructure',
    subtitle: 'Version control, cloud basics & delivery workflows',
    skills: ['Git', 'GitHub', 'AWS', 'Docker basics', 'Linux', 'CI/CD'],
    relatedProjectIds: ['llm-fallback-gateway', 'twiggy-genie'],
  },
];
