import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { LINKS, SITE } from '../data/site.js';

const INPUT_CLS =
  'w-full border border-line bg-raised px-4 py-3 font-mono text-sm text-bone placeholder:text-smoke/50 transition-colors duration-200 focus:border-accent focus:outline-none';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const channels = [
    { icon: Mail, label: 'email', value: SITE.email, href: LINKS.mail },
    { icon: Github, label: 'github', value: 'github.com/', href: LINKS.github },
    { icon: Linkedin, label: 'linkedin', value: 'linkedin.com/', href: LINKS.linkedin },
    { icon: MapPin, label: 'location', value: SITE.location, href: null },
  ];

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="border-b border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="07"
            kicker="start a new quest"
            title="Contact"
            note="If you have a quest that needs a builder — product, platform or AI tool — I'm listening."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal delay={80}>
            <p className="text-base leading-relaxed text-smoke">
              I'm currently available for internships, grad projects and freelance builds. The fastest
              way to reach me is email, and I usually reply within a day.
            </p>

            <ul className="mt-8 space-y-3">
              {channels.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-raised text-accent transition-transform duration-200 group-hover:scale-105">
                      <Icon size={16} strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-smoke">
                        {label}
                      </span>
                      <span className="block truncate text-sm text-bone">{value}</span>
                    </span>
                    {href && (
                      <ArrowUpRight
                        size={14}
                        className="ml-auto text-smoke opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:text-accent"
                      />
                    )}
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-4 border border-line bg-surface p-3 transition-colors duration-200 hover:border-accent/60"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 border border-line bg-surface p-3">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
              status: accepting quests · avg reply &lt; 24h
            </p>
          </Reveal>

          <Reveal delay={200}>
            {sent ? (
              <div className="hud relative flex h-full min-h-[22rem] flex-col items-center justify-center p-10 text-center">
                <CheckCircle2 size={44} strokeWidth={1.25} className="text-accent" />
                <h3 className="mt-6 font-display text-2xl font-bold text-bone">Message queued</h3>
                <p className="mt-3 max-w-sm font-mono text-sm text-smoke">
                  &gt; transmission received — I'll reply via {SITE.email} within a day.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="btn-ghost mt-8 text-[10px]"
                >
                  transmit another
                </button>
                <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-accent" />
                <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-accent" />
              </div>
            ) : (
              <form onSubmit={onSubmit} className="hud p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <p className="hud-label">// new_quest_form</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-smoke">
                    fields: 3
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-smoke">
                      your name
                    </span>
                    <input required type="text" name="name" placeholder="Ada Lovelace" className={INPUT_CLS} />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-smoke">
                      your email
                    </span>
                    <input required type="email" name="email" placeholder="ada@compiler.dev" className={INPUT_CLS} />
                  </label>
                </div>

                <label className="mt-5 block">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-smoke">
                    quest details
                  </span>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    placeholder="Describe the quest — role, project or idea."
                    className={`${INPUT_CLS} resize-none`}
                  />
                </label>

                <button type="submit" className="btn-primary group mt-6 w-full">
                  transmit message
                  <Send size={13} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}