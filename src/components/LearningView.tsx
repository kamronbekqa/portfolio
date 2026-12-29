'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TechIcon } from './TechIcon';

interface LearningCard {
  id: string;
  category: string;
  tech: string;
  status: string;
  summary: string;
  built: string;
}

interface LearningViewProps {
  dict: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filter_all: string;
    built_with_label: string;
    expand_hint: string;
    collapse_hint: string;
    categories: { id: string; label: string }[];
    cards: LearningCard[];
    goals_eyebrow: string;
    goals_title: string;
    goals: string[];
    timeline_eyebrow: string;
    timeline_title: string;
    timeline: { period: string; title: string; description: string }[];
  };
}

export function LearningView({ dict }: LearningViewProps) {
  const [activeCat, setActiveCat] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>('react-next');

  const filtered =
    activeCat === 'all' ? dict.cards : dict.cards.filter((c) => c.category === activeCat);

  const statusStyle = (status: string) => {
    const s = status.toLowerCase();
    if (s.includes('core') || s.includes('asosiy') || s.includes('основн')) {
      return 'bg-accent/15 text-accent-bright border-accent/35';
    }
    return 'bg-white/[0.04] text-text-secondary border-border-subtle';
  };

  return (
    <div className="bg-bg-primary min-h-[80svh]">
      {/* Header & Interactive Learning Cards */}
      <section className="relative pt-32 pb-20 px-5 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-[-10%] w-[620px] h-[420px] rounded-full bg-accent/[0.07] blur-[140px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 pb-8 border-b border-border-subtle"
          >
            <div className="lg:col-span-7">
              <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
              <h1 className="section-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                {dict.title}
              </h1>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
                {dict.subtitle}
              </p>
            </div>

            {/* Category Pills */}
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-1.5">
              {[{ id: 'all', label: dict.filter_all }, ...dict.categories].map((cat) => {
                const isActive = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCat(cat.id)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                      isActive
                        ? 'bg-accent/18 border-accent/45 text-white'
                        : 'bg-white/[0.025] border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-strong'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Interactive Expandable Learning Cards */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((card, i) => {
                const isExpanded = expandedId === card.id;
                return (
                  <motion.article
                    key={card.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.2) }}
                    className={`surface-card rounded-2xl overflow-hidden flex flex-col transition-colors ${
                      isExpanded ? 'border-border-accent' : 'hover:border-border-strong'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : card.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left p-6 flex flex-col flex-1"
                    >
                      <div className="flex items-center justify-between gap-2 mb-4 w-full">
                        <span className="w-9 h-9 rounded-xl bg-white/[0.04] border border-border-subtle flex items-center justify-center text-accent">
                          <TechIcon name={card.tech} className="w-4 h-4" />
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${statusStyle(
                            card.status
                          )}`}
                        >
                          {card.status}
                        </span>
                      </div>

                      <h2 className="font-display text-lg font-bold text-text-primary mb-2">
                        {card.tech}
                      </h2>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                        {card.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24 }}
                            className="overflow-hidden w-full"
                          >
                            <div className="mt-4 pt-4 border-t border-border-subtle text-xs text-text-primary/90 leading-relaxed">
                              <span className="font-mono text-[10px] uppercase tracking-wider text-accent block mb-1">
                                {dict.built_with_label}
                              </span>
                              {card.built}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-4 pt-3 border-t border-border-subtle/70 flex items-center justify-between w-full text-[11px] font-mono text-text-muted">
                        <span>{isExpanded ? dict.collapse_hint : dict.expand_hint}</span>
                        <span className={`transition-transform ${isExpanded ? 'rotate-180 text-accent' : ''}`}>
                          ↓
                        </span>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Goals + Milestone Timeline Split Band */}
      <section className="py-20 px-5 sm:px-6 lg:px-8 bg-bg-secondary border-t border-border-subtle">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Current Goals */}
          <div className="lg:col-span-5">
            <span className="section-eyebrow block mb-3">{dict.goals_eyebrow}</span>
            <h2 className="section-heading text-3xl sm:text-4xl font-bold mb-6">
              {dict.goals_title}
            </h2>
            <div className="space-y-3">
              {dict.goals.map((goal, idx) => (
                <div
                  key={goal}
                  className="surface-card rounded-2xl p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <span className="font-mono text-[11px] text-accent mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-sm text-text-secondary leading-relaxed">{goal}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Progression Timeline */}
          <div className="lg:col-span-7">
            <span className="section-eyebrow block mb-3">{dict.timeline_eyebrow}</span>
            <h2 className="section-heading text-3xl sm:text-4xl font-bold mb-6">
              {dict.timeline_title}
            </h2>
            <div className="relative pl-6 space-y-5">
              <div
                aria-hidden="true"
                className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-border-strong to-transparent"
              />
              {dict.timeline.map((step) => (
                <div key={step.period} className="relative surface-card rounded-2xl p-6">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[21px] top-7 w-2.5 h-2.5 rounded-full bg-bg-primary border-2 border-accent"
                  />
                  <span className="font-mono text-[11px] text-accent font-semibold block mb-1.5">
                    {step.period}
                  </span>
                  <h3 className="font-display text-lg font-bold text-text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
