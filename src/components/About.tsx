'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site';
import { TechIcon } from './TechIcon';

interface Pillar {
  title: string;
  description: string;
}

interface AboutProps {
  dict: {
    eyebrow: string;
    title: string;
    subtitle: string;
    narrative_title: string;
    narrative_body: string;
    narrative_footer: string;
    pillars_title: string;
    pillars: Pillar[];
    goals_title: string;
    goals: string[];
    interests_title: string;
    interests: string[];
    github_card_title: string;
    github_card_body: string;
    github_card_cta: string;
  };
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function About({ dict }: AboutProps) {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-28 lg:py-32 px-5 sm:px-6 lg:px-8 bg-bg-secondary border-y border-border-subtle overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Asymmetric Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
            <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold">
              {dict.title}
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-text-secondary leading-relaxed">
            {dict.subtitle}
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card A: Developer Narrative (Large) */}
          <motion.article
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-7 surface-card rounded-2xl p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-accent/[0.08] blur-3xl pointer-events-none"
            />
            <div className="relative">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-accent-bright mb-4">
                <span className="w-5 h-px bg-accent-bright" />
                {dict.narrative_title}
              </div>
              <p className="text-lg sm:text-xl text-text-primary leading-relaxed font-normal mb-6">
                {dict.narrative_body}
              </p>
            </div>
            <div className="relative pt-5 border-t border-border-subtle flex items-center justify-between gap-4 text-sm text-text-secondary">
              <span>{dict.narrative_footer}</span>
              <span className="hidden sm:inline-block font-mono text-xs text-accent-bright shrink-0">
                @{siteConfig.githubHandle}
              </span>
            </div>
          </motion.article>

          {/* Card B: Engineering Principles (Vertical) */}
          <motion.article
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-5 surface-card rounded-2xl p-7 sm:p-8 flex flex-col gap-5"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-text-muted">
              {dict.pillars_title}
            </h3>
            <div className="space-y-4">
              {dict.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 pb-4 last:pb-0 border-b last:border-b-0 border-border-subtle"
                >
                  <span className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent-bright font-mono text-[11px] shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary mb-1">
                      {pillar.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Card C: Development Goals */}
          <motion.article
            custom={2}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-4 surface-card rounded-2xl p-7"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-text-muted mb-5">
              {dict.goals_title}
            </h3>
            <ul className="space-y-3">
              {dict.goals.map((goal) => (
                <li key={goal} className="flex items-start gap-2.5 text-sm text-text-secondary leading-snug">
                  <svg className="w-4 h-4 text-accent-bright shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </motion.article>

          {/* Card D: Technical Interests */}
          <motion.article
            custom={3}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-4 surface-card rounded-2xl p-7"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-text-muted mb-5">
              {dict.interests_title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {dict.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-border-subtle text-xs font-medium text-text-primary hover:border-accent/40 transition-colors"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.article>

          {/* Card E: GitHub Open Source Card */}
          <motion.a
            custom={4}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="md:col-span-4 surface-card surface-card-interactive rounded-2xl p-7 flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-border-subtle flex items-center justify-center text-text-primary group-hover:text-accent-bright group-hover:border-accent/40 transition-colors mb-5">
                <TechIcon name="GitHub" className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-text-primary mb-2">
                {dict.github_card_title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {dict.github_card_body}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-accent-bright">
              <span>{dict.github_card_cta}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
