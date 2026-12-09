// Engineering recipes: one mechanism each, written so anyone can "cook" it.
// Every recipe links into the product where you can run it yourself.

export type Recipe = {
  slug: string;
  title: string;
  dish: string; // what you end up understanding
  product: string;
  ingredients: string[];
  steps: string[];
  formula: string;
  tasteTest: string; // a worked example with real numbers
  cookIt: { label: string; href: string };
  /** Optional Mermaid diagram name in /diagrams. */
  diagram?: string;
};

export const recipes: Recipe[] = [
  {
    slug: 'rsi',
    diagram: 'rsi',
    title: 'RSI from 15 closing prices',
    dish: 'Why a stock reads "overbought" at 70',
    product: 'BazaarPulse',
    ingredients: ['15 daily closing prices (14 changes)', 'Period N = 14', 'Wilder smoothing for every day after that'],
    steps: [
      'Take the 14 day-to-day changes. Split them into gains and losses (losses as positive numbers).',
      'Average gain = sum of gains / 14. Average loss = sum of losses / 14.',
      'For each later day: new average = (previous average × 13 + today) / 14.',
      'RS = average gain / average loss. Scale it to 0–100.',
    ],
    formula: 'RSI = 100 − 100 / (1 + RS)',
    tasteTest: 'Average gain 1.2, average loss 0.6 → RS = 2 → RSI = 100 − 100/3 = 66.7: strong momentum, approaching overbought.',
    cookIt: { label: 'Read the RSI guide on BazaarPulse', href: 'https://bazaarpulse.app/learn/rsi' },
  },
  {
    slug: 'rag',
    title: 'Retrieval for a RAG answer',
    dish: 'How an AI assistant finds the right paragraph',
    product: 'aiwisdom.dev',
    ingredients: ['Your documents', 'An embedding model', 'A vector index', 'The user question'],
    steps: [
      'Chunk the documents into passages small enough to quote.',
      'Embed every chunk into a vector and store it in the index.',
      'Embed the question with the same model.',
      'Retrieve the top-k chunks by similarity, rerank them, and put the best few in the prompt.',
    ],
    formula: 'similarity(q, d) = (q · d) / (|q| × |d|)',
    tasteTest: 'Bad chunking is the usual failure: split a table across two chunks and neither one scores high enough to be retrieved.',
    cookIt: { label: 'Run it in the RAG Visualiser', href: 'https://www.aiwisdom.dev/playground/rag-visualiser' },
  },
  {
    slug: 'bubble-sort',
    title: 'Bubble sort, pass by pass',
    dish: 'Where O(n²) actually comes from',
    product: 'PyAnimate',
    ingredients: ['A list: [5, 2, 4, 1, 3]', 'Two pointers next to each other'],
    steps: [
      'Compare each pair of neighbours from left to right.',
      'Swap them if they are out of order.',
      'After pass k, the k largest values are in their final place.',
      'Repeat for n − 1 passes.',
    ],
    formula: 'comparisons = (n − 1) + (n − 2) + … + 1 = n(n − 1) / 2  →  O(n²)',
    tasteTest: 'n = 5 → 4 + 3 + 2 + 1 = 10 comparisons. Double the list to 10 items and it becomes 45.',
    cookIt: { label: 'Watch it run in PyAnimate', href: 'https://pyanimate.com/en/playground' },
  },
  {
    slug: 'near-100',
    title: '97 × 96 in three steps',
    dish: 'Why the Vedic "near 100" shortcut is just algebra',
    product: 'SutraFlow',
    ingredients: ['Two numbers near 100', 'Their distance from 100 (the deficits)'],
    steps: [
      'Deficits: 100 − 97 = 3 and 100 − 96 = 4.',
      'Left part: 97 − 4 = 93 (either number minus the other deficit).',
      'Right part: 3 × 4 = 12 (written as two digits).',
      'Join them: 93 | 12.',
    ],
    formula: '(100 − a)(100 − b) = 100 × (100 − a − b) + a × b',
    tasteTest: '97 × 96 = 9312. Check: 100 × 93 + 12 = 9312.',
    cookIt: { label: 'Play the demo on SutraFlow', href: 'https://www.sutraflow.app/solve/multiply-numbers-near-100' },
  },
  {
    slug: 'react-render',
    title: 'A React state update, end to end',
    dish: 'What happens between setState and the pixels changing',
    product: 'How Things Work',
    ingredients: ['A component with state', 'The current fiber tree', 'A work-in-progress tree'],
    steps: [
      'setState schedules an update on the component’s fiber; it does not re-render immediately.',
      'Render phase: React builds a work-in-progress tree and diffs it against the current tree. This phase can be paused.',
      'Commit phase: React applies the DOM changes in one go. This phase cannot be paused.',
      'Effects run after commit; the work-in-progress tree becomes the current tree.',
    ],
    formula: 'UI = f(state); render is pure and interruptible, commit is not',
    tasteTest: 'Code that reads the DOM inside render sees the old UI, because commit has not happened yet.',
    cookIt: { label: 'Step through it on How Things Work', href: 'https://www.howthingswork.live/react' },
  },
];
