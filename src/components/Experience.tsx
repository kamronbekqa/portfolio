'use client';

import { motion } from 'framer-motion';

interface JourneyItem {
  period: string;
  tag: string;
  title: string;
  description: string;
}

interface ExperienceProps {
  dict: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: JourneyItem[];
  };
}

export function Experience({ dict }: ExperienceProps) {
  return (
    <section
      id="journey"
      className="relative py-24 sm:py-28 lg:py-32 px-5 sm:px-6 lg:px-8 bg-bg-primary overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-16"
        >
          <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {dict.title}
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-2xl leading-relaxed">
            {dict.subtitle}
          </p>
        </motion.div>

        {/* Vertical Editorial Timeline */}
        <div className="relative pl-6 sm:pl-8 md:pl-0">
          {/* Rail */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 md:left-[188px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-border-strong to-transparent"
          />

          <div className="space-y-8 sm:space-y-10">
            {dict.items.map((item, idx) => (
              <motion.article
                key={item.period}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 md:grid-cols-[170px_1fr] gap-3 md:gap-10 items-start"
              >
                {/* Period column */}
                <div className="md:text-right md:pt-5">
                  <span className="font-mono text-xs font-semibold text-accent-bright tracking-wide">
                    {item.period}
                  </span>
                </div>

                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[21px] sm:-left-[25px] md:left-[182px] top-1.5 md:top-[22px] w-3 h-3 rounded-full bg-bg-primary border-2 border-accent shadow-[0_0_0_4px_rgba(139,124,255,0.12)]"
                />

                {/* Content Card */}
                <div className="surface-card rounded-2xl p-6 sm:p-7">
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-text-secondary bg-white/[0.03] border border-border-subtle mb-3">
                    {item.tag}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-text-primary mb-2 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
