'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site';
import { HeroSlider } from './HeroSlider';
import { TechIcon } from './TechIcon';

interface HomeViewProps {
  lang: string;
  dict: {
    home: {
      eyebrow: string;
      slides: Array<{
        id: string;
        eyebrow: string;
        badge: string;
        title_first: string;
        title_last: string;
        subtitle: string;
        cta_primary: string;
        cta_secondary: string;
      }>;
      slider: {
        prev: string;
        next: string;
        pause_hint: string;
        go_to: string;
      };
      portals_eyebrow: string;
      portals_title: string;
      portals: Array<{
        key: string;
        index: string;
        title: string;
        description: string;
        cta: string;
      }>;
      social_eyebrow: string;
      social_title: string;
      social_subtitle: string;
    };
    social: {
      telegram: string;
      telegram_handle: string;
      telegram_note: string;
      instagram: string;
      instagram_status: string;
      instagram_note: string;
      github: string;
      github_handle: string;
      github_note: string;
    };
  };
}

export function HomeView({ lang, dict }: HomeViewProps) {
  const { home, social } = dict;

  const spanMap: Record<string, string> = {
    projects: 'md:col-span-7',
    learning: 'md:col-span-5',
    about: 'md:col-span-5',
    contact: 'md:col-span-7',
  };

  return (
    <div className="bg-bg-primary">
      <HeroSlider
        lang={lang}
        slides={home.slides}
        controls={home.slider}
        social={social}
      />

      {/* Portal Cards to Dedicated Multi-Pages */}
      <section className="relative py-20 sm:py-24 px-5 sm:px-6 lg:px-8 bg-bg-secondary border-y border-border-subtle overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="section-eyebrow block mb-2.5">{home.portals_eyebrow}</span>
              <h2 className="section-heading text-3xl sm:text-4xl font-bold">
                {home.portals_title}
              </h2>
            </div>
            <span className="font-mono text-xs text-text-muted">{home.eyebrow}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {home.portals.map((portal, i) => (
              <motion.div
                key={portal.key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={spanMap[portal.key] || 'md:col-span-6'}
              >
                <Link
                  href={`/${lang}/${portal.key}`}
                  className="group surface-card surface-card-interactive rounded-2xl p-7 sm:p-8 h-full flex flex-col justify-between relative overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {portal.index}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-white/[0.03] border border-border-subtle group-hover:border-accent/50 group-hover:bg-accent/10 flex items-center justify-center text-text-secondary group-hover:text-accent transition-all">
                        <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary group-hover:text-white tracking-tight mb-3">
                      {portal.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed max-w-lg">
                      {portal.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-border-subtle flex items-center justify-between text-xs font-medium text-accent">
                    <span>{portal.cta}</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Channels Strip */}
      <section className="relative py-20 px-5 sm:px-6 lg:px-8 bg-bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-xl mb-10">
            <span className="section-eyebrow block mb-2.5">{home.social_eyebrow}</span>
            <h2 className="section-heading text-2xl sm:text-3xl font-bold mb-3">
              {home.social_title}
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              {home.social_subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Telegram — Verified */}
            <a
              href={siteConfig.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="group surface-card surface-card-interactive rounded-2xl p-6 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-accent/15 border border-accent/35 flex items-center justify-center text-accent shrink-0">
                  <TechIcon name="Telegram" className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-text-primary group-hover:text-accent-bright transition-colors">
                    {social.telegram}
                  </h3>
                  <div className="font-mono text-xs text-accent mt-0.5">{social.telegram_handle}</div>
                  <p className="text-xs text-text-muted mt-2">{social.telegram_note}</p>
                </div>
              </div>
              <span className="text-text-muted group-hover:text-accent transition-colors">↗</span>
            </a>

            {/* Instagram — Unlinked Placeholder */}
            <div
              aria-disabled="true"
              className="surface-card rounded-2xl p-6 flex items-start justify-between gap-4 opacity-75 border-dashed"
            >
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-white/[0.03] border border-border-subtle flex items-center justify-center text-text-muted shrink-0">
                  <TechIcon name="Instagram" className="w-5 h-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold text-text-secondary">
                      {social.instagram}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[9.5px] font-mono uppercase bg-white/[0.04] border border-border-subtle text-text-muted">
                      {social.instagram_status}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted mt-2 leading-relaxed">
                    {social.instagram_note}
                  </p>
                </div>
              </div>
            </div>

            {/* GitHub — Verified */}
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group surface-card surface-card-interactive rounded-2xl p-6 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-white/[0.04] border border-border-strong flex items-center justify-center text-text-primary group-hover:text-accent transition-colors shrink-0">
                  <TechIcon name="GitHub" className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-text-primary group-hover:text-accent-bright transition-colors">
                    {social.github}
                  </h3>
                  <div className="font-mono text-xs text-text-secondary mt-0.5">{social.github_handle}</div>
                  <p className="text-xs text-text-muted mt-2">{social.github_note}</p>
                </div>
              </div>
              <span className="text-text-muted group-hover:text-accent transition-colors">↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
