'use client';

import { motion } from 'framer-motion';

interface FooterProps {
  dict: Record<string, any>;
}

export function Footer({ dict }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-[-50%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neon-blue/10 rounded-[100%] mix-blend-screen filter blur-[100px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between"
        >
          <div className="text-center md:text-left mb-8 md:mb-0">
            <h3 className="text-2xl font-black text-white tracking-tighter mb-2">
              PORTFOLIO<span className="text-neon-blue">.</span>
            </h3>
            <p className="text-silver/60 text-sm font-medium">
              {dict.tagline}
            </p>
          </div>

          <div className="text-center md:text-right text-silver/60 text-sm font-medium space-y-2">
            <p>© {currentYear} {dict.rights}</p>
            <p>{dict.built_with}</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
