'use client';

import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { TechIcon } from './TechIcon';

interface FooterProps {
  dict: {
    tagline: string;
    nav_title: string;
    social_title: string;
    rights: string;
    built_with: string;
    back_to_top: string;
  };
  navDict: Record<string, string>;
  lang: string;
}

export function Footer({ dict, navDict, lang }: FooterProps) {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: navDict.about, href: '#about' },
    { label: navDict.skills, href: '#skills' },
    { label: navDict.projects, href: '#projects' },
    { label: navDict.journey, href: '#journey' },
    { label: navDict.faq, href: '#faq' },
    { label: navDict.contact, href: '#contact' },
  ];

  return (
    <footer className="relative bg-bg-primary border-t border-border-subtle overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border-subtle">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#hero" className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-8 h-8 rounded-lg bg-bg-card border border-border-strong flex items-center justify-center font-display text-xs font-bold">
                <span className="text-text-primary">K</span>
                <span className="text-accent-bright">Q</span>
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-text-primary">
                {siteConfig.name}
              </span>
            </a>
            <p className="text-sm text-text-secondary max-w-sm leading-relaxed mb-5">
              {dict.tagline}
            </p>
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.025] border border-border-subtle">
              {siteConfig.supportedLocales.map((code) => (
                <Link
                  key={code}
                  href={`/${code}`}
                  className={`px-3 py-1 rounded-full font-mono text-[11px] uppercase transition-colors ${
                    lang === code
                      ? 'bg-accent/20 text-accent-bright'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {code}
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-4">
              {dict.nav_title}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-4">
              {dict.social_title}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-bright transition-colors"
                >
                  <TechIcon name="GitHub" className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-bright transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
                  </svg>
                  <span>portfoliobekdev.netlify.app</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-text-muted">
          <div className="space-y-1">
            <p>© {year} {siteConfig.name}. {dict.rights}</p>
            <p>{dict.built_with}</p>
          </div>
          <a
            href="#hero"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.03] border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors"
          >
            <span>{dict.back_to_top}</span>
            <span>↑</span>
          </a>
        </div>
      </div>

      {/* Subtle architectural closing watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center leading-none pb-2 -mt-2"
      >
        <span className="font-display font-bold tracking-[0.12em] uppercase text-[clamp(3.2rem,14vw,11rem)] text-white/[0.025] whitespace-nowrap">
          KAMRONBEK
        </span>
      </div>
    </footer>
  );
}
