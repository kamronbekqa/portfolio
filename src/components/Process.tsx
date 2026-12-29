'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface ProcessProps {
  dict: Record<string, any>;
}

export function Process({ dict }: ProcessProps) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const steps = dict.steps;

  return (
    <section id="process" className="relative py-32 px-6 overflow-hidden bg-black/40">
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-20">
          <span className="text-neon-purple text-sm font-semibold uppercase tracking-widest mb-4 block">
            {dict.subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            {dict.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step: { number: string; title: string; description: string }, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              <div className="glass p-8 rounded-2xl h-full border border-white/5 hover:border-neon-purple/30 transition-colors duration-300 z-10 relative bg-graphite/40">
                <div className="text-5xl font-black text-white/5 mb-6 group-hover:text-neon-purple/20 transition-colors duration-500">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-neon-purple transition-colors">
                  {step.title}
                </h3>
                <p className="text-silver/70 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-white/10 z-0" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
