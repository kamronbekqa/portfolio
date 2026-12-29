'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface ExperienceProps {
  dict: Record<string, any>;
}

export function Experience({ dict }: ExperienceProps) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="experience" className="relative py-32 px-6 overflow-hidden bg-black/40">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-4xl mx-auto"
      >
        <motion.div variants={itemVariants} className="flex flex-col items-center text-center mb-20">
          <span className="text-neon-blue text-sm font-semibold uppercase tracking-widest mb-4">
            {dict.subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            {dict.title}
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent transform md:-translate-x-1/2" />

          {dict.items.map((exp: { year: string; title: string; company: string; description: string }, index: number) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative flex flex-col md:flex-row items-center justify-between mb-16 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-neon-blue shadow-[0_0_15px_rgba(139,92,246,0.6)] transform -translate-x-1/2 mt-6 md:mt-0 z-10" />

              <div className="w-full md:w-[45%] pl-8 md:pl-0" />
              
              <div className={`w-full md:w-[45%] pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                <div className="glass p-8 rounded-2xl hover:glass-lg transition-all duration-300 border border-white/5 hover:border-neon-blue/30 relative group">
                  <div className={`absolute top-1/2 w-0 h-0 border-y-8 border-y-transparent ${index % 2 === 0 ? 'md:border-l-[16px] md:border-l-white/5 md:right-[-16px]' : 'md:border-r-[16px] md:border-r-white/5 md:left-[-16px]'} hidden md:block group-hover:border-opacity-30 transition-all`} />
                  
                  <span className="text-neon-blue text-sm font-bold mb-2 block">{exp.year}</span>
                  <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                  <h4 className="text-silver/60 font-medium mb-4">{exp.company}</h4>
                  <p className="text-silver/80 leading-relaxed text-sm">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
