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
  socialDict: Record<string, string>;
  lang: string;
}

export function Footer({ dict, navDict, socialDict, lang }: FooterProps) {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: navDict.home, href: `/${lang}` },
    { label: navDict.projects, href: `/${lang}/projects` },
    { label: navDict.learning, href: `/${lang}/learning` },
    { label: navDict.about, href: `/${lang}/about` },
    { label: navDict.contact, href: `/${lang}/contact` },
  ];

  return (
    <footer className="relative bg-bg-primary border-t border-border-subtle overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 pb-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-border-subtle">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href={`/${lang}`} className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="w-8 h-8 rounded-lg bg-bg-card border border-border-strong flex items-center justify-center font-display text-xs font-bold">
                <span className="text-text-primary">K</span>
                <span className="text-accent">Q</span>
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-text-primary">
                {siteConfig.shortName}
                <span className="text-accent">.</span>
              </span>
            </Link>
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

          {/* Pages */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-4">
              {dict.nav_title}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-accent-bright transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Socials */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-4">
              {dict.social_title}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-secondary hover:text-accent-bright transition-colors"
                >
                  <TechIcon name="Telegram" className="w-4 h-4 text-accent" />
                  <span>{socialDict.telegram_handle}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-secondary hover:text-accent-bright transition-colors"
                >
                  <TechIcon name="GitHub" className="w-4 h-4" />
                  <span>github.com/{siteConfig.githubHandle}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-text-muted">
                <TechIcon name="Instagram" className="w-4 h-4" />
                <span>
                  {socialDict.instagram}{' '}
                  <span className="text-[10px] font-mono uppercase">({socialDict.instagram_status})</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-text-muted">
          <div className="space-y-1">
            <p>© {year} {siteConfig.name} ({siteConfig.shortName}). {dict.rights}</p>
            <p>{dict.built_with}</p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.03] border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors"
          >
            <span>{dict.back_to_top}</span>
            <span>↑</span>
          </button>
        </div>
      </div>

      {/* Ultra-subtle closing arctic watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center leading-none pb-8 -mt-10"
      >
        <span className="font-display font-bold tracking-[0.18em] uppercase text-[clamp(3.2rem,14vw,10rem)] text-accent/[0.03] whitespace-nowrap">
          BEKDEV
        </span>
      </div>
    </footer>
  );
}
