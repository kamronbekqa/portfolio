'use client';
import { motion } from 'framer-motion';
import { useTheme } from './ThemeProvider';

interface HeroProps {
  dict: Record<string, any>;
}

export const Hero = ({ dict }: HeroProps) => {
  const { isDark } = useTheme();

  return (
    <section className={`relative h-screen flex items-center justify-center overflow-hidden transition-colors duration-500 ${
      isDark 
        ? 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900' 
        : 'bg-gradient-to-b from-white via-slate-50 to-white'
    }`}>
      {/* Floating UI Elements */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "circOut" }}
        className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
      >
        <div>
          <motion.h1 
            className={`text-6xl md:text-8xl font-bold mb-6 leading-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {dict.hero.name}
          </motion.h1>
          <p className={`text-xl mb-10 max-w-lg ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            {dict.hero.role}
          </p>
          <div className="flex gap-4">
            <button className={`px-8 py-4 font-semibold rounded-full hover:scale-105 transition-transform ${
              isDark 
                ? 'bg-white text-slate-900 hover:bg-slate-100' 
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}>
              {dict.hero.cta_primary}
            </button>
            <button className={`px-8 py-4 border font-semibold rounded-full backdrop-blur-md transition-all ${
              isDark 
                ? 'border-white/30 text-white hover:border-white/60' 
                : 'border-slate-900/30 text-slate-900 hover:border-slate-900/60'
            }`}>
              {dict.hero.cta_secondary}
            </button>
          </div>
        </div>

        <div className="relative group">
          {/* Realistic High-Quality Image Placeholder */}
          <div className={`relative z-10 rounded-2xl overflow-hidden border shadow-2xl ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}>
             <img src="/images/profile.jpg" alt={dict.hero.profile_alt} className="w-full grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
          {/* Floating Stats Card */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className={`absolute -bottom-10 -left-10 z-20 backdrop-blur-xl p-6 rounded-xl border shadow-2xl ${
              isDark 
                ? 'bg-slate-800/80 border-white/10' 
                : 'bg-white/80 border-slate-200'
            }`}
          >
            <p className={`text-4xl font-bold ${
              isDark ? 'text-indigo-400' : 'text-indigo-600'
            }`}>{dict.hero.project_count}</p>
            <p className={`text-sm ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>{dict.hero.project_label}</p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
