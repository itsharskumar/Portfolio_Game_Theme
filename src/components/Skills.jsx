import { BrainCircuit, Database, Layout, Server, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { SKILL_CATEGORIES, SKILL_NOTE } from '../data/skills.js';

const ICONS = { Layout, Server, BrainCircuit, Database, Wrench };

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            kicker="skills"
            title="Skill tree"
            note="Five branches, leveled by real projects shipped — not by checkbox-watching tutorials."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((cat, ci) => {
            const Icon = ICONS[cat.icon] ?? Layout;
            return (
              <Reveal key={cat.id} delay={ci * 70} className="h-full">
                <div className="hud group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center border border-line bg-raised text-accent transition-transform duration-300 group-hover:scale-105">
                        <Icon size={18} strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-bone">{cat.name}</h3>
                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-smoke">
                          node {String(ci + 1).padStart(2, '0')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mb-5 text-xs leading-relaxed text-smoke">{cat.blurb}</p>

                  <ul className="mt-auto space-y-3.5">
                    {cat.skills.map((skill) => (
                      <li key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="text-sm text-bone/90">{skill.name}</span>
                          <span className="font-mono text-[9px] uppercase tracking-widest text-smoke">
                            {skill.pips}/5
                          </span>
                        </div>
                        <div className="flex gap-1.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className={`h-1 flex-1 transition-colors duration-300 ${
                                i < skill.pips
                                  ? 'bg-accent'
                                  : 'bg-line group-hover:bg-line-soft'
                              }`}
                            />
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={5 * 70} className="h-full">
            <div className="flex h-full flex-col justify-between border border-dashed border-line-soft p-6">
              <p className="hud-label flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
                {SKILL_NOTE.label}
              </p>
              <p className="mt-4 font-mono text-sm leading-relaxed text-bone">
                &gt; {SKILL_NOTE.value}
                <span className="animate-blink text-accent">_</span>
              </p>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-smoke">
                +16xp when quest completes
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}