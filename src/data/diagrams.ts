// Alt text for the Mermaid diagrams in /diagrams (rendered to public/diagrams/*.svg).
export const diagramAlt: Record<string, string> = {
  recipe:
    'A system developers use every day, then 1: find the mechanism, 2: show the maths and the state, 3: let people step through it, 4: hand over the recipe you can cook yourself.',
  rsi: '15 closing prices give 14 changes. Gains and losses are averaged with Wilder smoothing over 14 periods. RS is average gain divided by average loss. RSI = 100 − 100 / (1 + RS). Below 30 is oversold, above 70 is overbought.',
  aiwisdom:
    'A knowledge base of 18 domains feeds a guided roadmap, visual tools and 45+ mock exams with an explanation page for every answer, so engineers learn how AI systems work. The same content is served to AI agents through an MCP server, OpenAPI and llms.txt.',
  bazaarpulse:
    'NSE price history goes into indicators coded from their formulas in TypeScript: momentum (RSI, MACD, Stochastic), trend (ADX, Ichimoku, SMA/EMA cross), volatility and volume (Bollinger, ATR, OBV, VWAP). They combine into one aggregate signal per stock, and /learn guides explain each formula, so you see the number and the maths behind it.',
  pyanimate:
    'Your Python in the Monaco editor runs in Pyodide, CPython compiled to WebAssembly, with no server. The execution trace drives a line-by-line animation and a Big O chart, so you watch the algorithm run.',
  howthingswork:
    'A topic written in MDX becomes an interactive React Flow diagram with step-through state in Zustand, next to a live code editor, so you see what runs at each step.',
  sutraflow:
    'Your calculation, for example 97 × 96, picks one of 16 sutras. A validated generator tested with Vitest drives a step-by-step animation with the algebra, and you move from watching to practising to doing it in your head.',
};
