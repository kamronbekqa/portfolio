'use client';

import { motion } from 'framer-motion';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

interface ProcessProps {
  dict: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
}

function StepVisual({ index }: { index: number }) {
  if (index === 0) {
    // Discovery & Planning — Connected node flow
    return (
      <div className="h-24 rounded-xl bg-[#0B0D13] border border-border-subtle p-4 flex items-center justify-between relative overflow-hidden">
        <div className="flex items-center gap-2 z-10 w-full justify-between">
          <div className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/35 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-accent-bright" />
          </div>
          <div className="flex-1 h-px border-t border-dashed border-white/20 mx-1" />
          <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex flex-col items-center justify-center gap-1">
            <span className="w-4 h-0.5 rounded bg-white/40" />
            <span className="w-3 h-0.5 rounded bg-white/25" />
          </div>
          <div className="flex-1 h-px border-t border-dashed border-white/20 mx-1" />
          <div className="w-8 h-8 rounded-lg bg-accent-cool/15 border border-accent-cool/35 flex items-center justify-center">
            <span className="w-2 h-2 rounded-sm bg-accent-cool" />
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    // UI/UX & Design — Color swatches & layout frame
    return (
      <div className="h-24 rounded-xl bg-[#0B0D13] border border-border-subtle p-3.5 flex flex-col justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-md bg-[#08090D] border border-white/15" />
          <span className="w-5 h-5 rounded-md bg-[#13161E] border border-white/10" />
          <span className="w-5 h-5 rounded-md bg-accent border border-white/15" />
          <span className="w-5 h-5 rounded-md bg-accent-cool/80 border border-white/15" />
          <span className="ml-auto font-mono text-[9px] text-text-muted">Aa 16</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="col-span-2 h-7 rounded-md bg-white/[0.04] border border-white/10" />
          <div className="col-span-1 h-7 rounded-md bg-accent/15 border border-accent/25" />
        </div>
      </div>
    );
  }

  if (index === 2) {
    // Development — Clean code lines
    return (
      <div className="h-24 rounded-xl bg-[#0B0D13] border border-border-subtle p-3.5 flex flex-col justify-center gap-2 font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-8 h-1.5 rounded-full bg-accent-bright/70" />
          <span className="w-12 h-1.5 rounded-full bg-white/25" />
          <span className="w-6 h-1.5 rounded-full bg-emerald-400/50" />
        </div>
        <div className="flex items-center gap-1.5 pl-4">
          <span className="w-14 h-1.5 rounded-full bg-sky-300/45" />
          <span className="w-10 h-1.5 rounded-full bg-white/15" />
        </div>
        <div className="flex items-center gap-1.5 pl-4">
          <span className="w-6 h-1.5 rounded-full bg-amber-300/50" />
          <span className="w-16 h-1.5 rounded-full bg-white/20" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-10 h-1.5 rounded-full bg-accent/60" />
        </div>
      </div>
    );
  }

  // Testing & Deployment — Checks & live status
  return (
    <div className="h-24 rounded-xl bg-[#0B0D13] border border-border-subtle p-3.5 flex flex-col justify-between font-mono text-[10px]">
      <div className="flex items-center justify-between text-text-secondary">
        <span>build &amp; typecheck</span>
        <span className="text-accent-cool">PASS</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
        <div className="h-full w-full rounded-full bg-gradient-to-r from-accent to-accent-cool" />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-text-muted">deploy // prod</span>
        <span className="inline-flex items-center gap-1.5 text-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-subtle" />
          READY
        </span>
      </div>
    </div>
  );
}

export function Process({ dict }: ProcessProps) {
  return (
    <section
      id="process"
      className="relative py-24 sm:py-28 lg:py-32 px-5 sm:px-6 lg:px-8 bg-bg-primary overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14"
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

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {dict.steps.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="surface-card surface-card-interactive rounded-2xl p-6 flex flex-col relative"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-accent-bright">
                  {step.number}
                </span>
                {index < dict.steps.length - 1 && (
                  <span className="hidden lg:inline-block text-text-muted text-xs">→</span>
                )}
              </div>

              <div className="mb-5">
                <StepVisual index={index} />
              </div>

              <h3 className="font-display text-lg font-bold text-text-primary mb-2 tracking-tight">
                {step.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
