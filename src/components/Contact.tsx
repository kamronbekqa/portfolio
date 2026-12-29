'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface ContactProps {
  dict: Record<string, any>;
}

export function Contact({ dict }: ContactProps) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/5 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none" />
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-4xl mx-auto"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="text-neon-purple text-sm font-semibold uppercase tracking-widest mb-4 block">
            {dict.subtitle}
          </span>
          <h2 className="text-5xl md:text-6xl font-black text-white">
            {dict.title}
          </h2>
        </motion.div>

        <motion.div variants={itemVariants} className="glass p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-glass-lg">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-silver/80 font-medium px-2">{dict.name}</label>
                <input
                  type="text"
                  placeholder={dict.name_placeholder}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-neon-purple/50 focus:bg-white/10 transition-all placeholder-white/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-silver/80 font-medium px-2">{dict.email}</label>
                <input
                  type="email"
                  placeholder={dict.email_placeholder}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-neon-purple/50 focus:bg-white/10 transition-all placeholder-white/20"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-silver/80 font-medium px-2">{dict.message}</label>
              <textarea
                rows={5}
                placeholder={dict.message_placeholder}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-neon-purple/50 focus:bg-white/10 transition-all resize-none placeholder-white/20"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 bg-white text-black font-bold rounded-xl transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_50px_rgba(255,255,255,0.3)] mt-4"
            >
              {dict.send}
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
}
