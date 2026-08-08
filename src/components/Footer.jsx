import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { LINKS, SITE } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-line-soft pb-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-sm text-bone">
              <span className="text-accent">&gt;_</span> {SITE.name}
            </p>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-smoke">
              {SITE.role}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[
              { icon: Github, href: LINKS.github, label: 'GitHub' },
              { icon: Linkedin, href: LINKS.linkedin, label: 'LinkedIn' },
              { icon: Twitter, href: LINKS.twitter, label: 'X / Twitter' },
              { icon: Mail, href: LINKS.mail, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center border border-line text-smoke transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Icon size={15} strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-smoke">
            © {new Date().getFullYear()} {SITE.name} — built with React · Tailwind · too much coffee
          </p>
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
            {SITE.status} — {SITE.version}
          </p>
        </div>
      </div>
    </footer>
  );
}