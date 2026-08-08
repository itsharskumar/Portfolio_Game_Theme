import { useState } from 'react';
import { ArrowUpRight, Blocks, Boxes, FileSearch, Gamepad2, Github, Leaf, Trophy } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { FILTERS, PROJECTS } from '../data/projects.js';

const ICONS = { Leaf, Blocks, Boxes, FileSearch, Gamepad2, Trophy };

const DIFF_PIPS = { EASY: 1, MODERATE: 2, HARD: 3, BOSS: 4 };
const STATUS_STYLES = {
  ok: { dot: 'bg-accent', text: 'text-accent', blink: false },
  active: { dot: 'bg-accent', text: 'text-accent', blink: true },
};

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const projects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category.includes(filter));

  return (
    <section id="projects" className="border-b border-line bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            kicker="quest log"
            title="Projects"
            note="A live log of quests — some finished, some actively being farmed for XP."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mb-12 flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-all duration-200 ${
                  filter === f.id
                    ? 'border-accent bg-accent text-ink'
                    : 'border-line text-smoke hover:border-accent/60 hover:text-bone'
                }`}
              >
                {f.label}
              </button>
            ))}
            <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-widest text-smoke md:inline">
              {projects.length} / {PROJECTS.length} quests shown
            </span>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => {
            const Icon = ICONS[p.icon] ?? Blocks;
            const st = STATUS_STYLES[p.statusTone] ?? STATUS_STYLES.active;
            return (
              <Reveal key={p.id} delay={(i % 2) * 90}>
                <article className="hud group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-glow">
                  {/* header strip */}
                  <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-smoke">
                      quest 0{i + 1} · {p.id}
                    </span>
                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-bone/80">
                      <span className="hidden sm:inline">difficulty</span>
                      {Array.from({ length: DIFF_PIPS[p.difficulty] ?? 2 }).map((_, d) => (
                        <span key={d} className="text-accent">■</span>
                      ))}
                      <span className="text-accent">{p.difficulty}</span>
                    </span>
                  </div>

                  {/* visual */}
                  <div className="bg-grid relative flex h-36 items-center justify-center border-b border-line bg-ink/60">
                    <span className="absolute inset-0 bg-gradient-to-b from-transparent to-surface/60" />
                    <span className="relative flex h-16 w-16 items-center justify-center border border-accent/25 bg-surface text-accent transition-transform duration-300 group-hover:scale-110">
                      <Icon size={28} strokeWidth={1.5} />
                    </span>
                    <span
                      className={`absolute left-4 top-4 flex items-center gap-1.5 border border-line bg-ink/80 px-2 py-1 font-mono text-[9px] uppercase tracking-widest ${st.text}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${st.dot} ${st.blink ? 'animate-blink' : ''}`} />
                      {p.status}
                    </span>
                    <span className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-widest text-smoke">
                      ★ {p.difficulty}
                    </span>
                  </div>

                  {/* body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-display text-xl font-bold tracking-tight text-bone transition-colors duration-200 group-hover:text-accent">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-smoke">{p.short}</p>

                    <p className="mt-4 flex items-start gap-2 font-mono text-xs text-accent">
                      <span className="mt-0.5">+</span>
                      <span className="text-accent/90">{p.highlight}</span>
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span key={t} className="tag">{t}</span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary group/demo flex-1 py-2.5"
                      >
                        live demo
                        <ArrowUpRight size={13} className="transition-transform duration-200 group-hover/demo:-translate-y-0.5 group-hover/demo:translate-x-0.5" />
                      </a>
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Source for ${p.title}`}
                        className="btn-ghost py-2.5"
                      >
                        <Github size={15} />
                      </a>
                    </div>
                  </div>

                  {/* corner notches */}
                  <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l-2 border-t-2 border-accent/60 transition-colors duration-300 group-hover:border-accent" />
                  <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r-2 border-t-2 border-accent/60 transition-colors duration-300 group-hover:border-accent" />
                </article>
              </Reveal>
            );
          })}

          {projects.length === 0 && (
            <p className="col-span-full border border-dashed border-line p-10 text-center font-mono text-sm text-smoke">
              &gt; no quests match this filter — try another one_
            </p>
          )}
        </div>
      </div>
    </section>
  );
}