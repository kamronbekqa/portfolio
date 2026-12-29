'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site';
import { TechIcon } from './TechIcon';

interface HeroProps {
  dict: Record<string, string>;
}

const coreStack = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Django', 'PostgreSQL'];

export function Hero({ dict }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-6 lg:px-8 overflow-hidden bg-bg-primary"
    >
      {/* Architectural backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 bg-dot-grid opacity-30"
          style={{
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, black 15%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, black 15%, transparent 75%)',
          }}
        />
        <div className="absolute -top-36 right-[-8%] w-[640px] h-[640px] rounded-full bg-accent/[0.11] blur-[140px]" />
        <div className="absolute bottom-[-22%] left-[-10%] w-[480px] h-[480px] rounded-full bg-accent-cool/[0.045] blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left — Editorial Headline & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-border-subtle mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-accent-cool animate-pulse-subtle" />
            <span className="text-xs font-mono text-text-secondary tracking-wide">
              {dict.badge}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base font-medium text-text-secondary mb-2"
          >
            {dict.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold tracking-[-0.045em] leading-[0.98] text-[clamp(2.85rem,7.2vw,5.4rem)] text-text-primary mb-6"
          >
            <span className="block">{dict.name_first}</span>
            <span className="block text-metallic">{dict.name_last}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl mb-9"
          >
            {dict.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 mb-10"
          >
            <a href="#projects" className="btn-primary px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-[13px] sm:text-sm whitespace-nowrap">
              <span>{dict.cta_primary}</span>
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
              </svg>
            </a>

            <a href="#contact" className="btn-secondary px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-[13px] sm:text-sm whitespace-nowrap">
              {dict.cta_secondary}
            </a>

            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.github_label}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/[0.03] border border-border-subtle hover:border-accent/50 hover:bg-white/[0.06] flex items-center justify-center text-text-secondary hover:text-white transition-all shrink-0"
            >
              <TechIcon name="GitHub" className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Compact core stack strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="flex flex-wrap items-center gap-2 pt-6 border-t border-border-subtle w-full max-w-xl"
          >
            {coreStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.025] border border-white/[0.06] text-xs text-text-secondary"
              >
                <TechIcon name={tech} className="w-3.5 h-3.5 text-text-muted" />
                <span>{tech}</span>
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right — Developer-Inspired Config Window */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          {/* Glow ring behind window */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/15 via-transparent to-accent-cool/10 blur-2xl opacity-70 pointer-events-none"
          />

          <div className="relative rounded-2xl border border-border-strong bg-[#0E1017]/95 backdrop-blur-xl shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)] overflow-hidden">
            {/* Window header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle bg-white/[0.02]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              <span className="font-mono text-[11px] text-text-muted">{dict.code_title}</span>
              <span className="w-10 text-right font-mono text-[10px] text-accent-bright">TS</span>
            </div>

            {/* Code body */}
            <div className="p-5 sm:p-6 font-mono text-[12px] sm:text-[13px] leading-[1.85] overflow-x-auto">
              <div className="grid grid-cols-[1.5rem_1fr] gap-3">
                <span className="text-text-muted/50 select-none text-right">1</span>
                <div>
                  <span className="text-accent-bright">export const</span>{' '}
                  <span className="text-text-primary">developer</span>{' '}
                  <span className="text-text-muted">=</span>{' '}
                  <span className="text-text-secondary">{'{'}</span>
                </div>

                <span className="text-text-muted/50 select-none text-right">2</span>
                <div className="pl-3">
                  <span className="text-text-secondary">name</span>
                  <span className="text-text-muted">:</span>{' '}
                  <span className="text-emerald-300/90">&apos;Kamronbek Qayumov&apos;</span>
                  <span className="text-text-muted">,</span>
                </div>

                <span className="text-text-muted/50 select-none text-right">3</span>
                <div className="pl-3">
                  <span className="text-text-secondary">github</span>
                  <span className="text-text-muted">:</span>{' '}
                  <span className="text-emerald-300/90">&apos;@{siteConfig.githubHandle}&apos;</span>
                  <span className="text-text-muted">,</span>
                </div>

                <span className="text-text-muted/50 select-none text-right">4</span>
                <div className="pl-3">
                  <span className="text-text-secondary">frontend</span>
                  <span className="text-text-muted">: [</span>
                  <span className="text-amber-200/85">&apos;React&apos;</span>
                  <span className="text-text-muted">,</span>{' '}
                  <span className="text-amber-200/85">&apos;Next.js&apos;</span>
                  <span className="text-text-muted">,</span>{' '}
                  <span className="text-amber-200/85">&apos;TS&apos;</span>
                  <span className="text-text-muted">],</span>
                </div>

                <span className="text-text-muted/50 select-none text-right">5</span>
                <div className="pl-3">
                  <span className="text-text-secondary">backend</span>
                  <span className="text-text-muted">: [</span>
                  <span className="text-sky-300/85">&apos;Node.js&apos;</span>
                  <span className="text-text-muted">,</span>{' '}
                  <span className="text-sky-300/85">&apos;Django&apos;</span>
                  <span className="text-text-muted">],</span>
                </div>

                <span className="text-text-muted/50 select-none text-right">6</span>
                <div className="pl-3">
                  <span className="text-text-secondary">databases</span>
                  <span className="text-text-muted">: [</span>
                  <span className="text-accent-bright">&apos;PostgreSQL&apos;</span>
                  <span className="text-text-muted">,</span>{' '}
                  <span className="text-accent-bright">&apos;MongoDB&apos;</span>
                  <span className="text-text-muted">],</span>
                </div>

                <span className="text-text-muted/50 select-none text-right">7</span>
                <div className="pl-3">
                  <span className="text-text-secondary">languages</span>
                  <span className="text-text-muted">: [</span>
                  <span className="text-emerald-300/90">&apos;uz&apos;</span>
                  <span className="text-text-muted">,</span>{' '}
                  <span className="text-emerald-300/90">&apos;en&apos;</span>
                  <span className="text-text-muted">,</span>{' '}
                  <span className="text-emerald-300/90">&apos;ru&apos;</span>
                  <span className="text-text-muted">],</span>
                </div>

                <span className="text-text-muted/50 select-none text-right">8</span>
                <div className="text-text-secondary">{'}'};</div>
              </div>
            </div>

            {/* Verified mini metrics strip */}
            <div className="grid grid-cols-2 border-t border-border-subtle bg-white/[0.015]">
              <div className="p-4 border-r border-border-subtle">
                <div className="font-display text-2xl font-bold text-text-primary tracking-tight">
                  {dict.stat_repos_value}
                </div>
                <div className="text-[11px] text-text-secondary mt-0.5">
                  {dict.stat_repos_label}
                </div>
              </div>
              <div className="p-4">
                <div className="font-display text-lg sm:text-xl font-bold text-accent-bright tracking-tight mt-0.5">
                  {dict.stat_langs_value}
                </div>
                <div className="text-[11px] text-text-secondary mt-1">
                  {dict.stat_langs_label}
                </div>
              </div>
            </div>
          </div>

          {/* Grounded bottom pill */}
          <div className="mt-3.5 flex items-center justify-between px-4 py-2.5 rounded-xl bg-bg-card border border-border-subtle text-xs">
            <span className="text-text-muted font-mono uppercase tracking-wider text-[10px]">
              {dict.focus_label}
            </span>
            <span className="text-text-primary font-medium flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-bright" />
              {dict.focus_value}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll hint on desktop */}
      <a
        href="#about"
        aria-label={dict.scroll_hint}
        className="hidden lg:flex items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 text-[11px] font-mono uppercase tracking-widest text-text-muted hover:text-text-secondary transition-colors"
      >
        <span>{dict.scroll_hint}</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          ↓
        </motion.span>
      </a>
    </section>
  );
}
