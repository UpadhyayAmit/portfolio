// Facts about aiwisdom.dev as published on the live site (checked Dec 2026).
// Figures are rounded down ("45+") so they stay true as the catalogue grows.
// Update here; both the home page and /systems read from this file.

const base = 'https://www.aiwisdom.dev';

export const aiwisdomStats = [
  { value: '175+', label: 'Articles' },
  { value: '18', label: 'Knowledge domains' },
  { value: '45+', label: 'Mock exams' },
  { value: '2,600+', label: 'Practice questions' },
  { value: '10+', label: 'Cert vendors' },
];

export type Subsystem = {
  id: string;
  name: string;
  summary: string;
  items: { label: string; href: string }[];
};

export const aiwisdomSubsystems: Subsystem[] = [
  {
    id: 'certs',
    name: 'Certification engine',
    summary:
      'Blueprint-mapped mock exams for AI certifications across Anthropic, Microsoft, AWS, Google, NVIDIA, GitHub, Databricks, Oracle, IBM and Snowflake. Every answer carries its own explanation page; scores unlock Silver / Gold / Platinum badges.',
    items: [
      { label: 'Mock exams', href: `${base}/playground/mock-exams` },
      { label: 'Certification paths', href: `${base}/ai-certifications` },
      { label: 'Badges', href: `${base}/ai-certifications/badges` },
    ],
  },
  {
    id: 'knowledge',
    name: 'Knowledge base',
    summary:
      'Production-focused articles organised into 18 domains, a 26-step "start here" roadmap, and reference layers: glossary, patterns, AI architecture, radar and landscape.',
    items: [
      { label: 'Start here', href: `${base}/start-here` },
      { label: 'Patterns', href: `${base}/patterns` },
      { label: 'AI architecture', href: `${base}/ai-architecture` },
    ],
  },
  {
    id: 'tools',
    name: 'Interactive tools',
    summary:
      'Hands-on instruments for engineers: token and cost calculators, a RAG visualiser (chunk → embed → retrieve → rerank), a Prompt Lab for regression-testing prompts, and a production-readiness checklist.',
    items: [
      { label: 'RAG Visualiser', href: `${base}/playground/rag-visualiser` },
      { label: 'Prompt Lab', href: `${base}/playground/prompt-lab` },
      { label: 'Cost calculator', href: `${base}/playground/cost-calc` },
    ],
  },
  {
    id: 'agents',
    name: 'Machine interface',
    summary:
      'The site is built to be consumed by AI agents as well as people: a public read-only MCP server (Streamable HTTP), an OpenAPI spec, an updates API, llms.txt, and a Markdown variant of every article.',
    items: [
      { label: 'MCP server card', href: `${base}/api/mcp/server-card` },
      { label: 'llms.txt', href: `${base}/llms.txt` },
      { label: 'OpenAPI', href: `${base}/openapi.json` },
    ],
  },
];
