'use client';

import { motion } from 'framer-motion';
import { TechIcon } from './TechIcon';

interface TechGroup {
  title: string;
  items: string[];
}

interface TechnologiesProps {
  dict: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: TechGroup[];
  };
}

export function Technologies({ dict }: TechnologiesProps) {
  return (
    <section
      id="technologies"
      className="relative py-24 sm:py-28 px-5 sm:px-6 lg:px-8 bg-bg-secondary border-y border-border-subtle overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-line-grid opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {dict.title}
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {dict.subtitle}
          </p>
        </motion.div>

        <div className="space-y-8">
          {dict.groups.map((group, gIdx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: gIdx * 0.08 }}
              className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-4 lg:gap-8 items-start"
            >
              <div className="flex items-center gap-3 lg:pt-4">
                <span className="font-mono text-[11px] text-accent-bright">0{gIdx + 1}</span>
                <h3 className="text-sm font-semibold text-text-primary tracking-tight">
                  {group.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-3">
                {group.items.map((tech) => (
                  <div
                    key={tech}
                    className="group surface-card surface-card-interactive rounded-xl p-4 flex flex-col items-center justify-center gap-2.5 text-center transition-transform duration-200 hover:-translate-y-1 cursor-default"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white/[0.03] border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-accent-bright group-hover:border-accent/35 transition-colors">
                      <TechIcon name={tech} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-text-secondary group-hover:text-text-primary transition-colors">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
