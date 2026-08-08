import { BrainCircuit, GitFork, Layers, Lock, Power, Puzzle, Trophy } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { ACHIEVEMENTS, RARITY } from '../data/achievements.js';

const ICONS = { Power, Layers, Trophy, BrainCircuit, Puzzle, GitFork };

export default function Achievements() {
  return (
    <section id="achievements" className="border-b border-line bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="06"
            kicker="trophy room"
            title="Achievements"
            note="Unlocked by shipping, not by screenshots."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => {
            const Icon = ICONS[a.icon] ?? Puzzle;
            const r = RARITY[a.rarity];
            return (
              <Reveal key={a.id} delay={(i % 3) * 80}>
                <div
                  className={`group relative h-full border p-5 transition-all duration-300 hover:-translate-y-1 ${
                    a.locked
                      ? 'border-line opacity-60'
                      : `${r.border} hover:bg-raised ${r.glow ? 'hover:shadow-glow' : ''}`
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center border ${r.border} bg-ink transition-transform duration-300 group-hover:scale-105 ${r.color}`}
                    >
                      {a.locked ? <Lock size={18} strokeWidth={1.75} /> : <Icon size={18} strokeWidth={1.75} />}
                    </span>
                    <span className={`flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] ${r.color}`}>
                      <span className={`h-1 w-1 ${r.pip}`} />
                      {a.rarity}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-base font-semibold text-bone">{a.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-smoke">{a.desc}</p>

                  <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-smoke">
                    {a.locked ? 'locked — next quest' : `unlocked · ${a.id}`}
                  </p>

                  {!a.locked && (
                    <>
                      <span className="absolute left-0 top-0 h-2 w-2 border-l-2 border-t-2 border-accent/50 transition-colors group-hover:border-accent" />
                      <span className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-accent/50 transition-colors group-hover:border-accent" />
                    </>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}