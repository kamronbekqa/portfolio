'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  dict: Record<string, any>;
  lang: string;
}

export function Navbar({ dict, lang }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { label: dict.about, href: '#about' },
    { label: dict.skills, href: '#skills' },
    { label: dict.services, href: '#services' },
    { label: dict.projects, href: '#projects' },
    { label: dict.experience, href: '#experience' },
    { label: dict.technologies, href: '#technologies' },
    { label: dict.process, href: '#process' },
    { label: dict.faq, href: '#faq' },
    { label: dict.contact, href: '#contact' },
  ];

  const languages = [
    { code: 'uz', name: "O'zbek" },
    { code: 'en', name: 'English' },
    { code: 'ru', name: 'Русский' },
  ];

  const switchLanguage = (newLang: string) => {
    if (newLang === lang) return;
    localStorage.setItem('portfolio-language', newLang);
    const newPath = pathname.replace(`/${lang}`, `/${newLang}`);
    router.push(newPath);
    setIsLangMenuOpen(false);
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('portfolio-language');
    if (savedLanguage && languages.some((language) => language.code === savedLanguage) && savedLanguage !== lang) {
      router.replace(pathname.replace(`/${lang}`, `/${savedLanguage}`));
    }
  }, [lang, pathname, router]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['hero', 'about', 'skills', 'services', 'projects', 'experience', 'technologies', 'process', 'faq', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`fixed top-0 left-0 right-0 z-nav transition-all duration-500 ${
        isScrolled ? 'glass' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.a
          href="#hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold gradient-text tracking-tighter"
        >
          PORTFOLIO<span className="text-neon">.</span>
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navItems.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              onClick={() => setActiveSection(item.href.substring(1))}
              className={`text-sm font-medium transition-colors duration-300 relative ${
                activeSection === item.href.substring(1)
                  ? 'text-neon'
                  : 'text-slate-500 dark:text-subtle-silver hover:text-slate-900 dark:hover:text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
              {activeSection === item.href.substring(1) && (
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-neon rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.a>
          ))}

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-silver hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {lang.toUpperCase()}
              <svg className={`w-4 h-4 transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <AnimatePresence>
              {isLangMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 py-2 w-32 glass rounded-xl shadow-glass overflow-hidden"
                >
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => switchLanguage(l.code)}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-slate-900/5 dark:hover:bg-white/10 ${
                        lang === l.code ? 'text-neon' : 'text-slate-600 dark:text-silver'
                      }`}
                    >
                      {l.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            className="text-slate-500 dark:text-silver hover:text-slate-900 dark:hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-slate-200 dark:border-white/5 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.href.substring(1));
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-base font-medium transition-colors ${
                    activeSection === item.href.substring(1)
                      ? 'text-neon'
                      : 'text-slate-500 dark:text-subtle-silver hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="h-px bg-slate-200 dark:bg-white/10 my-2" />
              <div className="flex gap-4">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      switchLanguage(l.code);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-sm font-medium ${lang === l.code ? 'text-neon' : 'text-slate-500 dark:text-subtle-silver'}`}
                  >
                    {l.code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
