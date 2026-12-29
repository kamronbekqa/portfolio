'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface TechnologiesProps {
  dict: Record<string, any>;
}

export function Technologies({ dict }: TechnologiesProps) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="technologies" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0a0a0a] to-[#111111]" />
      
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-7xl mx-auto text-center"
      >
        <span className="text-neon-blue text-sm font-semibold uppercase tracking-widest mb-4 block">
          {dict.subtitle}
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-16">
          {dict.title}
        </h2>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto">
          {dict.items.map((tech: string, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.1, 
                y: -5,
                boxShadow: '0 10px 25px rgba(139, 92, 246, 0.2)'
              }}
              className="px-6 py-3 glass rounded-full border border-white/10 hover:border-neon-blue/50 transition-all cursor-default text-silver/90 font-medium tracking-wide"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
