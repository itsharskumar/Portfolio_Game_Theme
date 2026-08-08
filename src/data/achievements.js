export const ACHIEVEMENTS = [
  {
    id: 'first-login',
    title: 'First Login',
    desc: 'Started the save file',
    icon: 'Power',
    rarity: 'COMMON',
    locked: false,
  },
  {
    id: 'fullstack',
    title: 'Full Stack Engineer',
    desc: 'Shipped full systems, front to back',
    icon: 'Layers',
    rarity: 'RARE',
    locked: false,
  },
  {
    id: 'hackathon',
    title: 'Hackathon Veteran',
    desc: 'Survived multiple 24h+ builds',
    icon: 'Trophy',
    rarity: 'RARE',
    locked: false,
  },
  {
    id: 'ai-explorer',
    title: 'AI Explorer',
    desc: 'Deployed LLM & vision tooling',
    icon: 'BrainCircuit',
    rarity: 'EPIC',
    locked: false,
  },
  {
    id: 'problem-solver',
    title: 'Problem Solver',
    desc: 'Slayed 400+ bugs and counting',
    icon: 'Puzzle',
    rarity: 'UNCOMMON',
    locked: false,
  },
  {
    id: 'oss',
    title: 'Open Source',
    desc: 'Committed outside the sandbox',
    icon: 'GitFork',
    rarity: 'COMMON',
    locked: true,
  },
];

export const RARITY = {
  COMMON: { color: 'text-smoke', border: 'border-line', pip: 'bg-smoke' },
  UNCOMMON: { color: 'text-bone', border: 'border-line', pip: 'bg-accent/60' },
  RARE: { color: 'text-accent', border: 'border-accent/40', pip: 'bg-accent' },
  EPIC: { color: 'text-accent', border: 'border-accent/60', pip: 'bg-accent', glow: true },
};