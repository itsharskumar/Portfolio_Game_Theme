const tier = {
  mastered: { label: 'MASTERED', pips: 5, color: 'bg-accent' },
  advanced: { label: 'ADVANCED', pips: 4, color: 'bg-accent/70' },
  building: { label: 'BUILDING', pips: 3, color: 'bg-accent/40' },
  learning: { label: 'LEARNING', pips: 2, color: 'bg-accent/25' },
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: 'Layout',
    blurb: 'Pixel-perfect UIs that ship fast.',
    skills: [
      { name: 'React', pips: 5 },
      { name: 'TypeScript', pips: 4 },
      { name: 'Tailwind CSS', pips: 5 },
      { name: 'Vite', pips: 4 },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: 'Server',
    blurb: 'APIs, auth, real-time flows.',
    skills: [
      { name: 'Node.js', pips: 5 },
      { name: 'Express', pips: 5 },
      { name: 'REST / WebSockets', pips: 4 },
      { name: 'Django', pips: 3 },
    ],
  },
  {
    id: 'ai',
    name: 'AI / ML',
    icon: 'BrainCircuit',
    blurb: 'LLM apps, RAG, vision models.',
    skills: [
      { name: 'Python', pips: 5 },
      { name: 'LangChain', pips: 4 },
      { name: 'TensorFlow / PyTorch', pips: 4 },
      { name: 'RAG Pipelines', pips: 4 },
    ],
  },
  {
    id: 'databases',
    name: 'Databases',
    icon: 'Database',
    blurb: 'Data that stays consistent.',
    skills: [
      { name: 'PostgreSQL', pips: 4 },
      { name: 'MongoDB', pips: 4 },
      { name: 'Redis', pips: 3 },
      { name: 'Prisma / SQL', pips: 4 },
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    icon: 'Wrench',
    blurb: 'The day-to-day toolkit.',
    skills: [
      { name: 'Git & GitHub', pips: 5 },
      { name: 'Docker', pips: 3 },
      { name: 'Linux / Bash', pips: 4 },
      { name: 'Vercel / Render', pips: 4 },
    ],
  },
];

export const SKILL_NOTE = {
  label: 'currently leveling',
  value: 'System design · Rust · Vector DBs',
};

export { tier };