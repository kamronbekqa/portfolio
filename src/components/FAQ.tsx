'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  dict: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta_note: string;
    cta_link: string;
    items: FAQItem[];
  };
}

export function FAQ({ dict }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative py-24 sm:py-28 lg:py-32 px-5 sm:px-6 lg:px-8 bg-bg-secondary border-y border-border-subtle overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left — Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-4 lg:sticky lg:top-28"
        >
          <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
          <h2 className="section-heading text-3xl sm:text-4xl font-bold mb-4">
            {dict.title}
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-7">
            {dict.subtitle}
          </p>
          <div className="pt-5 border-t border-border-subtle text-sm">
            <span className="text-text-muted block mb-1">{dict.cta_note}</span>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-accent-bright font-medium hover:text-white transition-colors"
            >
              <span>{dict.cta_link}</span>
              <span>→</span>
            </a>
          </div>
        </motion.div>

        {/* Right — Accessible Accordion */}
        <div className="lg:col-span-8 space-y-3">
          {dict.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`rounded-2xl border transition-colors duration-250 overflow-hidden ${
                  isOpen
                    ? 'bg-bg-card border-border-accent'
                    : 'bg-bg-card/60 border-border-subtle hover:border-border-strong'
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                >
                  <span
                    className={`font-display text-base sm:text-lg font-semibold tracking-tight transition-colors ${
                      isOpen ? 'text-white' : 'text-text-primary'
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-accent/15 border-accent/40 text-accent-bright rotate-45'
                        : 'bg-white/[0.03] border-border-subtle text-text-secondary'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-[15px] text-text-secondary leading-relaxed border-t border-border-subtle">
                        <div className="pt-4">{item.answer}</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
