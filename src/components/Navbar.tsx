'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';

interface NavbarProps {
  dict: {
    home: string;
    projects: string;
    learning: string;
    about: string;
    contact: string;
    open_menu: string;
    close_menu: string;
  };
  lang: string;
}

export function Navbar({ dict, lang }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { key: 'home', label: dict.home, href: `/${lang}` },
    { key: 'projects', label: dict.projects, href: `/${lang}/projects` },
    { key: 'learning', label: dict.learning, href: `/${lang}/learning` },
    { key: 'about', label: dict.about, href: `/${lang}/about` },
  ];

  const isActivePath = (href: string) => {
    const normalized = pathname.replace(/\/+$/, '') || '/';
    if (href === `/${lang}`) return normalized === `/${lang}`;
    return normalized === href || normalized.startsWith(`${href}/`);
  };

  const languages = [
    { code: 'uz', name: "O'zbek" },
    { code: 'en', name: 'English' },
    { code: 'ru', name: 'Русский' },
  ];

  const switchLanguage = (newLang: string) => {
    setIsLangMenuOpen(false);
    setIsMobileMenuOpen(false);
    if (newLang === lang) return;
    try {
      localStorage.setItem('portfolio-language', newLang);
    } catch {
      // Ignore storage failures
    }
    const updatedPath = pathname.startsWith(`/${lang}`)
      ? pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${newLang}`)
      : `/${newLang}`;
    router.push(updatedPath);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsLangMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsLangMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-lang-switcher]')) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled
          ? 'bg-[#060A12]/85 backdrop-blur-2xl border-b border-border-subtle shadow-[0_12px_40px_-24px_rgba(0,0,0,0.95)]'
          : 'bg-[#060A12]/45 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Personal Brand */}
        <Link href={`/${lang}`} className="flex items-center gap-2.5 group shrink-0">
          <span className="w-8 h-8 rounded-lg bg-bg-card border border-border-strong flex items-center justify-center font-display text-xs font-bold tracking-tight group-hover:border-accent/60 transition-colors">
            <span className="text-text-primary">K</span>
            <span className="text-accent">Q</span>
          </span>
          <span className="font-display font-bold tracking-[0.04em] text-sm sm:text-base text-text-primary">
            {siteConfig.shortName}
            <span className="text-accent">.</span>
          </span>
        </Link>

        {/* Desktop Multi-Page Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-border-subtle"
        >
          {navItems.map((item) => {
            const active = isActivePath(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                  active ? 'text-white' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="winter-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent/15 border border-accent/35"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <div className="relative" data-lang-switcher>
            <button
              type="button"
              onClick={() => setIsLangMenuOpen((v) => !v)}
              aria-expanded={isLangMenuOpen}
              aria-haspopup="listbox"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium text-text-secondary hover:text-text-primary bg-white/[0.03] border border-border-subtle hover:border-border-strong transition-colors"
            >
              <svg className="w-3.5 h-3.5 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
              </svg>
              <span>{lang.toUpperCase()}</span>
              <svg
                className={`w-3 h-3 transition-transform duration-200 ${isLangMenuOpen ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <AnimatePresence>
              {isLangMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  role="listbox"
                  className="absolute right-0 mt-2 w-36 rounded-xl bg-bg-card border border-border-strong shadow-2xl overflow-hidden py-1"
                >
                  {languages.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={lang === item.code}
                      onClick={() => switchLanguage(item.code)}
                      className={`w-full flex items-center justify-between px-3.5 py-2 text-xs transition-colors ${
                        lang === item.code
                          ? 'bg-accent/15 text-accent-bright font-medium'
                          : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.04]'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="font-mono text-[10px] opacity-70">{item.code.toUpperCase()}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href={`/${lang}/contact`}
            className={`${
              isActivePath(`/${lang}/contact`)
                ? 'btn-secondary border-accent/55 text-accent-bright'
                : 'btn-primary'
            } px-4 py-2 rounded-full text-xs`}
          >
            {dict.contact}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center rounded-full bg-white/[0.03] border border-border-subtle p-0.5">
            {languages.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => switchLanguage(item.code)}
                aria-label={item.name}
                className={`px-2 py-1 rounded-full text-[10px] font-mono font-semibold transition-colors ${
                  lang === item.code
                    ? 'bg-accent/20 text-accent-bright'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {item.code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? dict.close_menu : dict.open_menu}
            className="w-9 h-9 rounded-lg bg-white/[0.04] border border-border-subtle flex items-center justify-center text-text-primary hover:border-border-strong transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-bg-secondary/95 backdrop-blur-2xl border-t border-border-subtle"
          >
            <nav aria-label="Mobile" className="px-5 py-5 flex flex-col gap-1.5">
              {navItems.map((item) => {
                const active = isActivePath(item.href);
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-accent/15 text-accent-bright border border-accent/35'
                        : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-text-muted text-xs">→</span>
                  </Link>
                );
              })}

              <Link
                href={`/${lang}/contact`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary mt-2.5 py-3 rounded-xl text-sm w-full"
              >
                {dict.contact}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
