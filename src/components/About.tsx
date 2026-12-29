'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface AboutProps {
  dict: Record<string, any>;
}

export function About({ dict }: AboutProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden bg-slate-100/50 dark:bg-[#0a0c1a]/60">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-neon-blue/[0.03] dark:bg-neon-blue/5 rounded-full mix-blend-screen filter blur-[100px]" />
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={itemVariants} className="flex flex-col items-center text-center mb-20">
          <span className="text-neon text-sm font-semibold uppercase tracking-widest mb-4">
            {dict.subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-8 text-slate-900 dark:text-white">
            {dict.title}
          </h2>
          <div className="max-w-3xl space-y-6">
            <p className="text-lg text-slate-600 dark:text-zinc-400 font-light leading-relaxed">
              {dict.description_main}
            </p>
            <p className="text-lg text-slate-600 dark:text-zinc-400 font-light leading-relaxed">
              {dict.description_detail}
            </p>
          </div>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="glass p-8 rounded-2xl hover:glass-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-neon/10 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-neon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{dict.features.performance.title}</h3>
            <p className="text-slate-500 dark:text-subtle-silver text-sm">{dict.features.performance.description}</p>
          </div>
          <div className="glass p-8 rounded-2xl hover:glass-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-neon-blue/10 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-neon-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{dict.features.pixel_perfect.title}</h3>
            <p className="text-slate-500 dark:text-subtle-silver text-sm">{dict.features.pixel_perfect.description}</p>
          </div>
          <div className="glass p-8 rounded-2xl hover:glass-lg transition-all duration-300">
            <div className="w-12 h-12 rounded-full bg-neon-purple/10 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-neon-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{dict.features.global_scale.title}</h3>
            <p className="text-slate-500 dark:text-subtle-silver text-sm">{dict.features.global_scale.description}</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
