import { useEffect, useState } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import useSectionSpy from '../hooks/useSectionSpy.js';
import { LINKS, NAV, SITE } from '../data/site.js';

const DESKTOP_NAV = NAV.filter((n) => n.id !== 'achievements');

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useSectionSpy(NAV.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-line-soft bg-ink/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <button
          onClick={() => go('home')}
          className="group flex items-center gap-2 font-mono text-sm tracking-wide"
          aria-label="Go to home"
        >
          <span className="text-accent transition-transform duration-200 group-hover:-translate-y-0.5">
            &gt;_
          </span>
          <span className="font-semibold text-bone">HARSH.TIWARI</span>
          <span className="hidden text-smoke sm:inline">/developer</span>
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {DESKTOP_NAV.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => go(item.id)}
                className={`relative px-3 py-2 font-mono text-[11px] uppercase tracking-widest transition-colors duration-200 ${
                  active === item.id ? 'text-accent' : 'text-smoke hover:text-bone'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-px bg-accent transition-all duration-300 ${
                    active === item.id ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 border border-line-soft bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-smoke md:flex">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
            lvl {String(SITE.level).padStart(2, '0')}
          </div>
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-smoke transition-colors duration-200 hover:text-accent"
            >
              <Github size={17} strokeWidth={1.75} />
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-smoke transition-colors duration-200 hover:text-accent"
            >
              <Linkedin size={17} strokeWidth={1.75} />
            </a>
          </div>
          <button
            onClick={() => setOpen((v) => !v)}
            className="border border-line p-2 text-bone transition-colors hover:border-accent hover:text-accent lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line-soft bg-ink/95 backdrop-blur-md lg:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
            {NAV.map((item, i) => (
              <li key={item.id}>
                <button
                  onClick={() => go(item.id)}
                  className={`flex w-full items-center justify-between border-b border-line-soft py-3 text-left font-mono text-sm uppercase tracking-widest transition-colors ${
                    active === item.id ? 'text-accent' : 'text-bone hover:text-accent'
                  }`}
                >
                  {item.label}
                  <span className="text-[10px] text-smoke">0{i + 1}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}