'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const testimonialAvatars = [
  {
    avatar: '👩‍💼',
  },
  {
    avatar: '👨‍💼',
  },
  {
    avatar: '👩‍💻',
  },
  {
    avatar: '👨‍🎨',
  },
];

interface TestimonialsProps {
  dict: Record<string, any>;
}

export function Testimonials({ dict }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % dict.items.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [dict.items.length]);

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="testimonials" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-neon-purple/10 rounded-full mix-blend-screen filter blur-3xl opacity-20" />
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={itemVariants} className="mb-16 text-center">
          <h2 className="text-display-sm font-bold mb-4">
            {dict.title} <span className="gradient-text">{dict.title_highlight}</span>
          </h2>
          <p className="text-body-lg text-silver/80 max-w-3xl mx-auto font-light">
            {dict.subtitle}
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-2xl p-8 md:p-12"
            >
              <div className="flex flex-col items-center text-center">
                <div className="text-6xl mb-4">
                  {testimonialAvatars[currentIndex].avatar}
                </div>
                <p className="text-body-lg text-silver/80 mb-6 italic leading-relaxed">
                  "{dict.items[currentIndex].content}"
                </p>
                <div>
                  <p className="font-semibold text-white">
                    {dict.items[currentIndex].author}
                  </p>
                  <p className="text-neon text-body-sm">
                    {dict.items[currentIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation dots */}
          <div className="flex gap-2 justify-center mt-8">
            {dict.items.map((_: unknown, index: number) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-neon w-8'
                    : 'bg-silver/30 hover:bg-silver/60'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
