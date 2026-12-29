'use client';

import { motion } from 'framer-motion';
import { TechIcon } from './TechIcon';

interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

interface SkillsProps {
  dict: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: SkillCategory[];
  };
}

const categoryLayoutClasses: Record<string, string> = {
  frontend: 'md:col-span-7',
  backend: 'md:col-span-5',
  databases: 'md:col-span-4',
  tools: 'md:col-span-4',
  uiux: 'md:col-span-4',
};

const categoryAccentClasses: Record<string, string> = {
  frontend: 'text-accent-bright bg-accent/10 border-accent/25',
  backend: 'text-accent-cool bg-accent-cool/10 border-accent-cool/25',
  databases: 'text-sky-300 bg-sky-400/10 border-sky-400/25',
  tools: 'text-amber-300 bg-amber-400/10 border-amber-400/25',
  uiux: 'text-fuchsia-300 bg-fuchsia-400/10 border-fuchsia-400/25',
};

export function Skills({ dict }: SkillsProps) {
  return (
    <section
      id="skills"
      className="relative py-24 sm:py-28 lg:py-32 px-5 sm:px-6 lg:px-8 bg-bg-primary overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full bg-accent/[0.045] blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14"
        >
          <div className="lg:col-span-6">
            <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
            <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold">
              {dict.title}
            </h2>
          </div>
          <p className="lg:col-span-6 text-sm sm:text-base text-text-secondary leading-relaxed">
            {dict.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {dict.categories.map((cat, index) => (
            <motion.article
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`${
                categoryLayoutClasses[cat.id] || 'md:col-span-4'
              } surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider border ${
                      categoryAccentClasses[cat.id] || 'text-accent-bright bg-accent/10 border-accent/25'
                    }`}
                  >
                    0{index + 1} · {cat.items.length}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-text-primary mb-2 tracking-tight">
                  {cat.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                  {cat.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <div
                    key={skill}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.028] border border-border-subtle hover:border-accent/40 hover:bg-white/[0.055] text-xs font-medium text-text-primary transition-all duration-200 cursor-default"
                  >
                    <TechIcon name={skill} className="w-4 h-4 text-text-secondary shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
