// Single source of truth for project / case-study content.
// Keep every claim verifiable from the live product or its repository.

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  image: string;
  live?: string;
  github?: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  problem: string;
  constraints: string[];
  design: string[];
  tradeoff: string;
  lesson: string;
};

export const projects: Project[] = [
  {
    slug: 'aiwisdom',
    title: 'AI Wisdom',
    tagline: 'AI engineering knowledge platform, certification engine and agent-readable API.',
    category: 'Platform',
    image: '/aiwisdom.png',
    live: 'https://www.aiwisdom.dev',
    github: 'https://github.com/UpadhyayAmit/aiwisdom.dev',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Vercel', 'MCP'],
    metrics: [
      { label: 'Mock exams', value: '45+' },
      { label: 'Articles', value: '175+' },
    ],
    problem:
      'Engineers preparing for AI roles and certifications have to stitch together vendor docs, blog posts and paid question banks, none of which explain production trade-offs.',
    constraints: [
      'One author maintaining hundreds of pages and thousands of questions',
      'Content must stay readable by people and by AI agents',
      'Free tier has to be cheap to serve',
    ],
    design: [
      'Content split into 18 domains with a guided roadmap, so pages compose into learning paths instead of a flat blog',
      'Mock-exam engine with per-question explanation pages and score-based badges',
      'Public read-only MCP server, OpenAPI spec, llms.txt and Markdown variants as a first-class machine interface',
    ],
    tradeoff:
      'Exposing content through MCP and Markdown makes it easy for agents to quote without a visit; the bet is that being the cited source is worth more than the pageview.',
    lesson: 'Design content as an API first; the website becomes one client of it.',
  },
  {
    slug: 'bazaarpulse',
    title: 'BazaarPulse',
    tagline: 'Indian market intelligence platform with real-time NSE data.',
    category: 'Fintech Platform',
    image: '/bazaarpulse.png',
    live: 'https://bazaarpulse.app',
    github: 'https://github.com/UpadhyayAmit/bazaarpulse',
    stack: ['Next.js', 'Supabase', 'Redis', 'TypeScript'],
    metrics: [
      { label: 'Data', value: 'Real-Time NSE' },
      { label: 'Cache', value: 'Redis (Upstash)' },
    ],
    problem:
      'Retail investors need live NSE quotes, screeners and analytics in one place, but the exchange data is served to browsers, not to a documented public API.',
    constraints: [
      'Upstream sessions are cookie-gated and expire',
      'Burst traffic concentrates in market hours',
      'Must not hammer the upstream source',
    ],
    design: [
      'Browser-like NSE client with automatic cookie refresh, isolated behind one module',
      'Upstash Redis read-through cache tuned to market hours',
      'Supabase for persisted user and screener data',
    ],
    tradeoff:
      'Cache TTLs trade freshness for upstream load and cost; quotes can lag by the TTL in exchange for stable latency and fewer upstream failures.',
    lesson: 'Treat every third-party dependency as unreliable: isolate it, cache it, and degrade gracefully.',
  },
  {
    slug: 'pyanimate',
    title: 'PyAnimate',
    tagline: 'Interactive browser-based Python algorithm learning playground.',
    category: 'EdTech Tool',
    image: '/pyanimate.png',
    live: 'https://pyanimate.com',
    github: 'https://github.com/UpadhyayAmit/PyAnimate',
    stack: ['Next.js', 'Pyodide', 'Monaco', 'Framer Motion'],
    metrics: [
      { label: 'Runtime', value: 'Pyodide WASM' },
      { label: 'Lessons', value: '50 Interactive' },
    ],
    problem:
      'Learners need to see algorithms execute line by line, but running arbitrary user Python on a server is a security and cost problem.',
    constraints: [
      'Untrusted code must never reach a server',
      'Near-zero marginal cost per user',
      'Step-through execution with Big O visualisation',
    ],
    design: [
      'Python runs entirely in the browser via Pyodide (CPython compiled to WebAssembly)',
      'Monaco editor for a real IDE experience',
      'Execution trace drives animations and complexity charts',
    ],
    tradeoff:
      'A heavier first load (the WASM runtime) buys a sandbox for free and removes the backend entirely.',
    lesson: 'Moving compute to the client can delete a whole class of infrastructure and security work.',
  },
  {
    slug: 'howthingswork',
    title: 'How Things Work',
    tagline: 'Visual encyclopedia explaining the internals of technologies.',
    category: 'Education Platform',
    image: '/howthingswork.png',
    live: 'https://www.howthingswork.live',
    github: 'https://github.com/UpadhyayAmit/howthingswork',
    stack: ['Next.js', 'React Flow', 'Framer Motion', 'Zustand'],
    metrics: [
      { label: 'Visuals', value: 'React Flow' },
      { label: 'Content', value: 'MDX' },
    ],
    problem:
      'Internals such as React Fiber, Azure Functions and .NET garbage collection are hard to grasp from prose alone.',
    constraints: [
      'Diagrams must be interactive, not static images',
      'New topics must be cheap to author',
    ],
    design: [
      'React Flow graphs with step-through state managed in Zustand',
      'MDX content so each topic mixes prose, diagrams and live code editors',
    ],
    tradeoff: 'Interactive diagrams cost more to author than images, so the MDX pipeline keeps the per-topic cost down.',
    lesson: 'Complex technical concepts are best taught through interactive visual traversal.',
  },
  {
    slug: 'sutraflow',
    title: 'SutraFlow',
    tagline: 'Interactive Vedic Mathematics learning platform.',
    category: 'EdTech Tool',
    image: '/sutraflow.png',
    live: 'https://www.sutraflow.app',
    github: 'https://github.com/UpadhyayAmit/SutraFlow',
    stack: ['Next.js', 'KaTeX', 'Framer Motion', 'Vitest'],
    metrics: [
      { label: 'Math', value: 'KaTeX Rendering' },
      { label: 'Testing', value: '100% Coverage' },
    ],
    problem: 'Mental-math techniques are taught as tricks without showing why they work.',
    constraints: [
      'Generated problems must always be mathematically valid',
      'Learners progress from watching to doing',
    ],
    design: [
      'Watch, Guided Practice and Mental Math modes with step-by-step animations',
      'Validated problem generators covered by Vitest',
    ],
    tradeoff: 'Strict generator validation limits problem variety in exchange for never showing a wrong answer.',
    lesson: 'Teaching algorithms requires conceptual proofs alongside practice.',
  },
];
