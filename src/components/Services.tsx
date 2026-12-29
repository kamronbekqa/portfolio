'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface ServicesProps {
  dict: Record<string, any>;
}

export function Services({ dict }: ServicesProps) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const services = [
    {
      icon: '✨',
      title: dict.frontend.title,
      description: dict.frontend.description,
    },
    {
      icon: '🎬',
      title: dict.animations.title,
      description: dict.animations.description,
    },
    {
      icon: '🏗️',
      title: dict.architecture.title,
      description: dict.architecture.description,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="services" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-[-10%] w-[600px] h-[600px] bg-neon-purple/[0.03] dark:bg-neon-purple/5 rounded-full mix-blend-screen filter blur-[120px]" />
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={itemVariants} className="flex flex-col items-center text-center mb-20">
          <span className="text-neon-purple text-sm font-semibold uppercase tracking-widest mb-4">
            {dict.subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            {dict.title}
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass p-10 rounded-2xl border border-slate-200 dark:border-white/5 hover:border-neon-purple/30 transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-500 origin-left">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white group-hover:text-neon-purple transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 dark:text-silver/80 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
