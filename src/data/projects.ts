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
  /** What a developer understands after using it, in one sentence. */
  explains: string;
  /** How the product makes the mechanism visible (the "method" of the recipe). */
  method: string[];
  /** Best single page to start from. */
  tryIt: { label: string; href: string };
  /** One-line outcome for the reader, shown first. */
  outcome: string;
  /** Problem → approach → impact, a few words each, drawn as a flow diagram. */
  flow: { problem: string; approach: string; impact: string };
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
    tagline: 'AI engineering explained: articles, visual tools, mock exams and an MCP server.',
    category: 'AI Engineering',
    image: '/aiwisdom.png',
    live: 'https://www.aiwisdom.dev',
    github: 'https://github.com/UpadhyayAmit/aiwisdom.dev',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Vercel', 'MCP'],
    metrics: [
      { label: 'Mock exams', value: '45+' },
      { label: 'Articles', value: '175+' },
    ],
    explains: 'How production AI systems actually work: RAG, agents, evals, observability, and what each certification really tests.',
    method: [
      'Every topic taught five ways: read it, see it in a visualiser, animate a step-by-step run, test yourself, build from a template',
      'RAG Visualiser shows chunk → embed → retrieve → rerank on your own text',
      'Mock exams where every answer has its own explanation page, not just a score',
    ],
    tryIt: { label: 'Open the RAG Visualiser', href: 'https://www.aiwisdom.dev/playground/rag-visualiser' },
    outcome: 'Learn how production AI works, and prepare for the exam.',
    flow: {
      problem: 'AI know-how scattered across vendor docs and paid question banks',
      approach: 'One free system: guided roadmap, visual tools, mock exams with every answer explained',
      impact: 'Engineers learn AI systems and prepare for certifications in one place',
    },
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
    tagline: 'Indian market platform that teaches the maths behind technical indicators.',
    category: 'Market Math',
    image: '/bazaarpulse.png',
    live: 'https://bazaarpulse.app',
    github: 'https://github.com/UpadhyayAmit/bazaarpulse',
    stack: ['Next.js', 'Supabase', 'Redis', 'TypeScript'],
    metrics: [
      { label: 'Data', value: 'Real-Time NSE' },
      { label: 'Cache', value: 'Redis (Upstash)' },
    ],
    explains: 'How technical indicators work: the formula behind RSI, MACD, Bollinger Bands, Ichimoku and six more, what their signals mean, and where they fail.',
    method: [
      'A guide per indicator: plain-English mechanism, the formula, signals, use cases and limitations',
      'The same indicators computed live on real NSE stocks, so the maths meets real price data',
      'Beginner → Advanced labels, so learners know where to start',
    ],
    tryIt: { label: 'Read how RSI is calculated', href: 'https://bazaarpulse.app/learn/rsi' },
    outcome: 'See the maths behind every stock indicator.',
    flow: {
      problem: 'Indicators used as black boxes',
      approach: '10 indicators coded from their formulas, each explained next to the chart',
      impact: 'Traders read a signal and know where the number came from',
    },
    problem:
      'Retail investors use RSI or MACD without knowing what they compute, and the live NSE data needed to practise on is served to browsers, not to a documented public API.',
    constraints: [
      'Upstream sessions are cookie-gated and expire',
      'Burst traffic concentrates in market hours',
      'Must not hammer the upstream source',
    ],
    design: [
      'All 10 indicators implemented from their formulas in TypeScript (RSI, MACD, Bollinger, Stochastic, ATR, OBV, ADX, Ichimoku, VWAP, moving averages), then combined into one aggregate signal per stock',
      'Browser-like NSE client with automatic cookie refresh, isolated behind one module',
      'Upstash Redis read-through cache tuned to market hours',
      'Supabase for persisted user and screener data',
    ],
    tradeoff:
      'Cache TTLs trade freshness for upstream load and cost; quotes can lag by the TTL in exchange for stable latency and fewer upstream failures.',
    lesson: 'Show the formula next to the number. A signal you cannot explain is a signal you should not trade on.',
  },
  {
    slug: 'pyanimate',
    title: 'PyAnimate',
    tagline: 'Watch Python algorithms execute, line by line.',
    category: 'Algorithms',
    image: '/pyanimate.png',
    live: 'https://pyanimate.com',
    github: 'https://github.com/UpadhyayAmit/PyAnimate',
    stack: ['Next.js', 'Pyodide', 'Monaco', 'Framer Motion'],
    metrics: [
      { label: 'Runtime', value: 'Pyodide WASM' },
      { label: 'Lessons', value: '50 Interactive' },
    ],
    explains: 'How algorithms execute: every line, variable and comparison, with the time complexity that results.',
    method: [
      'Python runs in the browser and is animated line by line, with the variables, call stack and comparisons visible',
      '5 guided tracks from Foundation to Mastery, 50+ algorithm lessons',
      'Each run ends with its Big O, so complexity is observed rather than memorised',
    ],
    tryIt: { label: 'Open the playground', href: 'https://pyanimate.com/en/playground' },
    outcome: 'Watch an algorithm run, one line at a time.',
    flow: {
      problem: 'Algorithms are hard to picture from code alone',
      approach: 'Python runs in your browser and animates every line and variable',
      impact: 'Learners see Big O happen instead of memorising it',
    },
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
    tagline: 'Interactive explanations of how runtimes and frameworks work inside.',
    category: 'Runtime Internals',
    image: '/howthingswork.png',
    live: 'https://www.howthingswork.live',
    github: 'https://github.com/UpadhyayAmit/howthingswork',
    stack: ['Next.js', 'React Flow', 'Framer Motion', 'Zustand'],
    metrics: [
      { label: 'Visuals', value: 'React Flow' },
      { label: 'Content', value: 'MDX' },
    ],
    explains: 'How runtimes and frameworks behave inside: React, JavaScript, the .NET CLR, ASP.NET Core, Azure and more.',
    method: [
      'A knowledge map across 11 categories, from React and the CLR to system design and AI/ML',
      'Interactive diagrams you step through, instead of static boxes and arrows',
      'Live code editors next to the explanation',
    ],
    tryIt: { label: 'Explore the knowledge map', href: 'https://www.howthingswork.live' },
    outcome: 'See what React, the CLR and ASP.NET Core do at runtime.',
    flow: {
      problem: 'Framework internals are hidden behind prose',
      approach: 'Interactive diagrams you step through, beside live code',
      impact: 'Developers understand what really runs when their code runs',
    },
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
    tagline: 'The algebra behind Vedic mental-math shortcuts, animated.',
    category: 'Mental Math',
    image: '/sutraflow.png',
    live: 'https://www.sutraflow.app',
    github: 'https://github.com/UpadhyayAmit/SutraFlow',
    stack: ['Next.js', 'KaTeX', 'Framer Motion', 'Vitest'],
    metrics: [
      { label: 'Math', value: 'KaTeX Rendering' },
      { label: 'Testing', value: '100% Coverage' },
    ],
    explains: 'Why Vedic mental-math shortcuts work: all 16 sutras with the algebra that proves each one.',
    method: [
      'Type a calculation and get the shortcut for it, played as a step-by-step animation',
      '19 everyday problems, e.g. 97 × 96 in 3 steps instead of 12',
      'Watch → guided practice → mental math, across a 5-level learning path',
    ],
    tryIt: { label: 'See 97 × 96 in three steps', href: 'https://www.sutraflow.app/solve/multiply-numbers-near-100' },
    outcome: 'Do mental maths faster, and know why it works.',
    flow: {
      problem: 'Mental-math shortcuts taught as tricks',
      approach: 'Each of the 16 sutras played step by step, with the algebra behind it',
      impact: '97 × 96 in 3 steps instead of 12, and the reason it works',
    },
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
