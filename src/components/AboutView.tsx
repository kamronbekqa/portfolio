'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DeveloperAvatar } from './DeveloperAvatar';

interface AboutViewProps {
  dict: {
    eyebrow: string;
    title: string;
    subtitle: string;
    avatar_cta: string;
    narrative_title: string;
    narrative_body: string;
    narrative_body_2: string;
    modal: {
      close: string;
      role: string;
      intro: string;
      tech_title: string;
      interests_title: string;
      goals_title: string;
      telegram_cta: string;
      github_cta: string;
    };
    principles_title: string;
    principles: { title: string; description: string }[];
    interests_title: string;
    interests: string[];
    goals_title: string;
    goals: string[];
    faq_eyebrow: string;
    faq_title: string;
    faq: { question: string; answer: string }[];
  };
}

export function AboutView({ dict }: AboutViewProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-bg-primary min-h-[80svh]">
      {/* Top Identity Hero with Interactive Santa-Hat Avatar */}
      <section className="relative pt-32 pb-20 px-5 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 w-[680px] h-[420px] rounded-full bg-accent/[0.075] blur-[150px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Interactive Avatar Spotlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center surface-card rounded-3xl py-10 px-6 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-dot-grid opacity-25 pointer-events-none"
            />
            <div className="relative z-10">
              <DeveloperAvatar
                size="lg"
                ctaLabel={dict.avatar_cta}
                modalDict={dict.modal}
                interests={dict.interests}
                goals={dict.goals}
                interactive
              />
            </div>
          </motion.div>

          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
            <h1 className="section-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              {dict.title}
            </h1>
            <p className="text-base sm:text-lg text-accent mb-6">{dict.subtitle}</p>
            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
              <p className="text-text-primary/95">{dict.narrative_body}</p>
              <p>{dict.narrative_body_2}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Principles, Interests & Goals Bento */}
      <section className="py-20 px-5 sm:px-6 lg:px-8 bg-bg-secondary border-y border-border-subtle">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-12 mb-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              {dict.principles_title}
            </h2>
          </div>

          {dict.principles.map((p, idx) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="md:col-span-4 surface-card rounded-2xl p-7"
            >
              <span className="font-mono text-xs text-accent block mb-4">0{idx + 1}</span>
              <h3 className="font-display text-lg font-bold text-text-primary mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">{p.description}</p>
            </motion.article>
          ))}

          <div className="md:col-span-6 surface-card rounded-2xl p-7 mt-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-5">
              {dict.interests_title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {dict.interests.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-2 rounded-xl bg-white/[0.03] border border-border-subtle text-xs sm:text-sm text-text-primary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 surface-card rounded-2xl p-7 mt-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-5">
              {dict.goals_title}
            </h3>
            <ul className="space-y-3">
              {dict.goals.map((goal) => (
                <li key={goal} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Compact FAQ Accordion */}
      <section className="py-20 px-5 sm:px-6 lg:px-8 bg-bg-primary">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <span className="section-eyebrow block mb-2.5">{dict.faq_eyebrow}</span>
            <h2 className="section-heading text-3xl sm:text-4xl font-bold">
              {dict.faq_title}
            </h2>
          </div>

          <div className="space-y-3">
            {dict.faq.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-colors overflow-hidden ${
                    isOpen
                      ? 'bg-bg-card border-border-accent'
                      : 'bg-bg-card/60 border-border-subtle hover:border-border-strong'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-text-primary">
                      {item.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform ${
                        isOpen
                          ? 'rotate-45 border-accent/45 bg-accent/15 text-accent'
                          : 'border-border-subtle text-text-secondary'
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-sm text-text-secondary leading-relaxed border-t border-border-subtle">
                          <div className="pt-4">{item.answer}</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
