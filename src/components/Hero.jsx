import { ArrowRight, Github, Linkedin, Mail, Terminal, Twitter } from 'lucide-react';
import { LINKS, SITE } from '../data/site.js';

const ease = (d) => ({ animationDelay: `${d}ms` });

export default function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line-soft pt-32 pb-20 md:pt-40 md:pb-28"
    >
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="hud-label animate-fade-up mb-6 flex items-center gap-2" style={ease(0)}>
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
            player 01 — initializing profile
          </p>

          <h1 className="animate-fade-up font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl xl:text-7xl" style={ease(90)}>
            Harsh
            <br />
            <span className="text-accent">Tiwari</span>
          </h1>

          <p
            className="animate-fade-up mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm tracking-wide text-bone/90 sm:text-base"
            style={ease(180)}
          >
            <span className="text-smoke">///</span> Full Stack Developer <span className="text-smoke">&amp;</span> AI Engineer
          </p>

          <p
            className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-smoke md:text-lg"
            style={ease(280)}
          >
            {SITE.blurb}
          </p>

          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-4" style={ease(380)}>
            <button onClick={() => go('projects')} className="btn-primary group">
              view projects
              <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button onClick={() => go('contact')} className="btn-ghost">
              <Mail size={14} />
              contact me
            </button>
          </div>

          <div className="animate-fade-up mt-10 flex items-center gap-2" style={ease(460)}>
            {[
              { icon: Github, href: LINKS.github, label: 'GitHub' },
              { icon: Linkedin, href: LINKS.linkedin, label: 'LinkedIn' },
              { icon: Twitter, href: LINKS.twitter, label: 'X / Twitter' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center border border-line text-smoke transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Icon size={17} strokeWidth={1.75} />
              </a>
            ))}
            <span className="ml-2 hidden font-mono text-[10px] uppercase tracking-[0.25em] text-smoke sm:inline">
              — {SITE.location}
            </span>
          </div>
        </div>

        <div className="animate-fade-up relative" style={ease(300)}>
          <div className="hud relative">
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <span className="hud-label">player profile</span>
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent">
                <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
                {SITE.online}
              </span>
            </div>

            <div className="relative overflow-hidden p-5 sm:p-6">
              <div className="bg-grid absolute inset-0 opacity-40" />
              <div className="relative flex items-center gap-5">
                <div className="relative h-24 w-24 shrink-0 border border-accent/30 p-1 sm:h-28 sm:w-28">
                  <div className="flex h-full w-full items-center justify-center border border-line bg-raised font-display text-3xl font-bold text-accent">
                    HT
                  </div>
                  <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-ink px-2 font-mono text-[9px] uppercase tracking-widest text-accent underline decoration-accent/40 underline-offset-4">
                    lvl {String(SITE.level).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <p className="font-display text-xl font-bold tracking-tight sm:text-2xl">Harsh Tiwari</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-smoke">
                    class: developer
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-smoke">React</span>
                    <span className="border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-smoke">Node</span>
                    <span className="border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-smoke">Python</span>
                  </div>
                </div>
              </div>

              <div className="relative mt-6 grid grid-cols-3 divide-x divide-line border border-line bg-raised/60">
                {[
                  { k: 'projects', v: '12+' },
                  { k: 'tech', v: '18' },
                  { k: 'quests', v: 'live' },
                ].map((s) => (
                  <div key={s.k} className="px-3 py-3 text-center">
                    <p className="font-mono text-lg font-semibold text-accent">{s.v}</p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-smoke">{s.k}</p>
                  </div>
                ))}
              </div>

              <div className="relative mt-6">
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                  <span className="text-smoke">xp — next level</span>
                  <span className="text-accent">{SITE.xp}%</span>
                </div>
                <div className="h-1.5 w-full border border-line bg-raised p-px">
                  <div className="h-full bg-accent transition-all duration-1000" style={{ width: `${SITE.xp}%` }} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-line border-t border-line">
              <div className="border-r border-line px-4 py-3">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-smoke">
                  <Terminal size={12} />
                  $ whoami
                </p>
                <p className="mt-1.5 truncate font-mono text-xs text-bone/80">fullstack.ai/engineer</p>
              </div>
              <div className="px-4 py-3">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-smoke">
                  <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />$ status
                </p>
                <p className="mt-1.5 truncate font-mono text-xs text-bone/80">accepting quests</p>
              </div>
            </div>

            {/* corner notches */}
            <span className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-accent" />
            <span className="absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-accent" />
            <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-accent" />
            <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-accent" />
          </div>

          <p className="mt-3 hidden px-1 font-mono text-[10px] uppercase tracking-[0.25em] text-smoke sm:block">
            // character sheet · generated locally · no cloud
          </p>
        </div>
      </div>
    </section>
  );
}