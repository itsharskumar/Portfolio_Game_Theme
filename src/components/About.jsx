import { CheckSquare, Square } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { ABOUT_INTRO, MISSION, STATS } from '../data/about.js';

export default function About() {
  return (
    <section id="about" className="border-b border-line bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading index="02" kicker="about" title="Player profile" />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={80}>
            <p className="text-lg leading-relaxed text-bone/90 md:text-xl">{ABOUT_INTRO}</p>
            <dl className="mt-8 space-y-3 border-l border-line pl-5 font-mono text-sm">
              <div className="flex gap-2">
                <dt className="text-smoke">// class</dt>
                <dd className="text-bone">Full Stack / AI Engineer</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-smoke">// location</dt>
                <dd className="text-bone">India · remote-friendly</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-smoke">// playstyle</dt>
                <dd className="text-accent">ship small, ship often, iterate</dd>
              </div>
            </dl>
          </Reveal>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 90}>
                  <div className="hud group relative p-5 transition-colors duration-300 hover:border-accent/50">
                    <p className="font-display text-3xl font-bold text-bone transition-colors group-hover:text-accent sm:text-4xl">
                      {s.value}
                      <span className="text-accent">{s.suffix}</span>
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-smoke">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={160}>
              <div className="hud p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
                    {MISSION.title} — {MISSION.codename}
                  </p>
                  <span className="tag">priority: high</span>
                </div>
                <p className="text-sm leading-relaxed text-smoke">{MISSION.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {MISSION.objectives.map((o) => (
                    <li
                      key={o.text}
                      className={`flex items-start gap-3 font-mono text-xs sm:text-sm ${
                        o.done ? 'text-bone/80' : 'text-smoke'
                      }`}
                    >
                      {o.done ? (
                        <CheckSquare size={15} className="mt-0.5 shrink-0 text-accent" />
                      ) : (
                        <Square size={15} className="mt-0.5 shrink-0 text-smoke" />
                      )}
                      <span className={o.done ? '' : 'text-bone'}>{o.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}