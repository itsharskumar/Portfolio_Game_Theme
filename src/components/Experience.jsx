import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { JOURNEY } from '../data/journey.js';

export default function Experience() {
  return (
    <section id="journey" className="border-b border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="05"
            kicker="progression"
            title="XP timeline"
            note="Every level is a phase I actually levelled through — no skipped grind."
          />
        </Reveal>

        <ol className="relative mx-auto max-w-3xl">
          <span aria-hidden className="absolute left-[13px] top-2 bottom-2 w-px bg-line sm:left-[15px]" />
          {JOURNEY.map((step, i) => {
            const isCurrent = step.xp === 'CURRENT';
            return (
              <li key={step.level} className="relative pl-12 pb-12 last:pb-0 sm:pl-16">
                <span
                  className={`absolute left-0 top-1 flex h-7 w-7 items-center justify-center border font-mono text-[9px] ${
                    isCurrent
                      ? 'border-accent bg-accent/15 text-accent'
                      : 'border-line bg-surface text-smoke'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <Reveal delay={i * 70}>
                  <div className="group">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                        {step.level}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-smoke">
                        {step.title}
                      </span>
                      {!isCurrent ? (
                        <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-accent/80">
                          {step.xp}
                        </span>
                      ) : (
                        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
                          in progress
                        </span>
                      )}
                    </div>

                    <p className="hud mt-3 p-5 transition-colors duration-300 group-hover:border-accent/50 sm:p-6">
                      <span className="text-sm font-semibold text-bone">
                        {step.subtitle}
                        <span className="mx-2 text-line">·</span>
                        <span className="font-mono text-xs font-normal text-smoke">{step.period}</span>
                      </span>
                      <span className="mt-3 block text-sm leading-relaxed text-smoke">{step.desc}</span>
                      <span className="mt-4 flex flex-wrap gap-1.5">
                        {step.tags.map((t) => (
                          <span key={t} className="tag">{t}</span>
                        ))}
                      </span>
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}