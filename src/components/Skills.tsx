'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface SkillsProps {
  dict: Record<string, any>;
}

function SkillCard({ skill, index }: { skill: { name: string; level: number }; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="glass rounded-xl p-6 transition-all duration-300 border border-slate-200 dark:border-white/5 hover:border-neon/30 hover:shadow-glow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium text-slate-900 dark:text-white">{skill.name}</h4>
        <span className="text-neon text-xs font-bold px-2 py-1 bg-neon/10 rounded-full">{skill.level}%</span>
      </div>
      <div className="w-full bg-slate-200 dark:bg-graphite rounded-full h-1.5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 + 0.3 }}
          className="h-full bg-gradient-to-r from-neon via-neon-blue to-neon-purple rounded-full"
        />
      </div>
    </motion.div>
  );
}

export function Skills({ dict }: SkillsProps) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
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
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            {dict.title}
          </h2>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          {dict.skill_groups.map((category: { title: string; skills: { name: string; level: number }[] }, categoryIndex: number) => (
            <motion.div key={categoryIndex} variants={itemVariants} className="mb-16 last:mb-0">
              <h3 className="text-xl font-bold mb-8 text-slate-800 dark:text-white/90 border-b border-slate-200 dark:border-white/10 pb-4 inline-block">{category.title}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.skills.map((skill, index) => (
                  <SkillCard key={index} skill={skill} index={index} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
