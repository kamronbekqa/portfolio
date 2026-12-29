'use client';

import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/config/site';

interface AssistantProps {
  lang: string;
  dict: {
    button_label: string;
    title: string;
    subtitle: string;
    close: string;
    placeholder: string;
    send: string;
    greeting: string;
    suggestions: string[];
  };
}

interface ChatMessage {
  id: number;
  role: 'assistant' | 'user';
  text: string;
}

/**
 * Local portfolio-aware reply engine.
 * Structured cleanly so a future `/api/assistant` AI endpoint can replace this function.
 */
function generateLocalReply(query: string, lang: string): string {
  const q = query.toLowerCase();

  const isUz = lang === 'uz';
  const isRu = lang === 'ru';

  if (/(who|kim|кто|about|haqida|обо|kamron|bekdev|каюмов)/.test(q)) {
    if (isUz)
      return "Kamronbek Qayumov (BEKDEV) — O'zbekistondan Full-Stack va Frontend dasturchi. React, Next.js, TypeScript, Node.js va Python/Django bilan zamonaviy veb-ilovalar yaratadi. Ochiq kodlari github.com/kamronbekqa’da joylashgan.";
    if (isRu)
      return 'Камронбек Каюмов (BEKDEV) — Full-Stack и Frontend разработчик из Узбекистана. Создаёт современные веб-приложения на React, Next.js, TypeScript, Node.js и Python/Django. Код открыт на github.com/kamronbekqa.';
    return "Kamronbek Qayumov (BEKDEV) is a Full-Stack & Frontend Developer from Uzbekistan building clean web platforms with React, Next.js, TypeScript, Node.js, and Python / Django. He has 64 public repositories on github.com/kamronbekqa.";
  }

  if (/(project|loyiha|проект|voltmax|pitsa|dacha|hotel|course|kurs|сайт|demo|work)/.test(q)) {
    if (isUz)
      return "4 ta asosiy loyiha:\n1. VoltMaxHub (jonli: https://voltmaxhub.uz) — generatorlar ijarasi platformasi (React 19, Node.js, Prisma, PostgreSQL).\n2. PitsaMaster — React/Vite + Django REST buyurtma ilovasi.\n3. Coastal Luxury Dacha — band qilish tizimi (React, R3F, Django/Node, MongoDB).\n4. Online Course Platform — ko'p modulli Django ta'lim tizimi (HTMX, Tailwind).";
    if (isRu)
      return '4 главных проекта:\n1. VoltMaxHub (онлайн: https://voltmaxhub.uz) — аренда генераторов (React 19, Node.js, Prisma, PostgreSQL).\n2. PitsaMaster — приложение заказов (React/Vite + Django REST).\n3. Coastal Luxury Dacha — бронирование (React, R3F, Django/Node, MongoDB).\n4. Online Course Platform — модульная LMS на Django (HTMX, Tailwind).';
    return 'There are 4 main projects on the Projects page:\n1. VoltMaxHub (Live: https://voltmaxhub.uz) — generator rental platform (React 19, Node.js, Prisma, PostgreSQL).\n2. PitsaMaster — React/Vite + Django REST ordering app.\n3. Coastal Luxury Dacha — booking app (React, R3F, Django/Node, MongoDB).\n4. Online Course Platform — multi-app Django LMS (HTMX, Tailwind).';
  }

  if (/(stack|tech|stek|texno|стек|техно|tool|skill|React|Django|Node|Python|TypeScript)/i.test(q)) {
    if (isUz)
      return "Asosiy stek:\n• Frontend: React, Next.js, TypeScript, Vite, Tailwind CSS, Framer Motion\n• Backend: Node.js, Express.js, Python, Django, Django REST Framework\n• Bazalar: PostgreSQL, Prisma ORM, MongoDB, SQLite\n• Vositalar: Git, GitHub, Netlify, Vercel, Render";
    if (isRu)
      return 'Основной стек:\n• Frontend: React, Next.js, TypeScript, Vite, Tailwind CSS, Framer Motion\n• Backend: Node.js, Express.js, Python, Django, Django REST Framework\n• БД: PostgreSQL, Prisma ORM, MongoDB, SQLite\n• Инструменты: Git, GitHub, Netlify, Vercel, Render';
    return 'Core stack:\n• Frontend: React, Next.js, TypeScript, Vite, Tailwind CSS, Framer Motion\n• Backend: Node.js, Express.js, Python, Django, Django REST Framework\n• Data: PostgreSQL, Prisma ORM, MongoDB, SQLite\n• Workflow: Git, GitHub, Netlify, Vercel, Render';
  }

  if (/(learn|o'rgan|organ|учит|изуч|goal|maqsad|цел)/.test(q)) {
    if (isUz)
      return "O'rganish sahifasida joriy maqsadlar keltirilgan: Next.js App Router + TypeScript arxitekturasini chuqurlashtirish, PostgreSQL tezligi va Prisma migratsiyalari, mobil uchun tez interaktiv UI hamda avtomatlashtirilgan testlar.";
    if (isRu)
      return 'На странице обучения указаны цели: углубить архитектуру TypeScript в Next.js App Router, оптимизацию PostgreSQL и миграции Prisma, лёгкий мобильный UI и автоматические тесты.';
    return 'Current learning goals include deeper TypeScript architecture with Next.js App Router, PostgreSQL performance & Prisma migrations, faster mobile interactive UIs, and automated testing. Check the Learning page for full interactive cards.';
  }

  if (/(contact|aloqa|bog'lan|контакт|связ|telegram|instagram|email|github)/.test(q)) {
    if (isUz)
      return `Eng tez aloqa — Telegram: ${siteConfig.social.telegram} (@BEK_PAPK).\nGitHub: ${siteConfig.social.github}\nInstagram: hali ulanmagan (tasdiqlangan username kiritilmagan).`;
    if (isRu)
      return `Самый быстрый способ — Telegram: ${siteConfig.social.telegram} (@BEK_PAPK).\nGitHub: ${siteConfig.social.github}\nInstagram: пока не привязан.`;
    return `Fastest way to reach Kamronbek is Telegram: ${siteConfig.social.telegram} (@BEK_PAPK).\nGitHub: ${siteConfig.social.github}\nInstagram: unlinked until his verified handle is added.`;
  }

  if (isUz)
    return "Men lokal portfolio yordamchisiman. Quyidagi mavzular bo'yicha yordam bera olaman: Kamronbek kim, loyihalar (VoltMaxHub, PitsaMaster...), texnologiya steki, o'rganish maqsadlari va Telegram aloqa (@BEK_PAPK).";
  if (isRu)
    return 'Я локальный помощник портфолио. Могу рассказать о Камронбеке, его проектах (VoltMaxHub, PitsaMaster...), стеке технологий, обучении и контактах (Telegram @BEK_PAPK).';
  return "I'm a local portfolio guide powered by real site data. Try asking who Kamronbek is, about his projects (VoltMaxHub, PitsaMaster...), his tech stack, what he's learning, or how to contact him on Telegram (@BEK_PAPK).";
}

export function SmartAssistant({ lang, dict }: AssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: 'assistant', text: dict.greeting },
  ]);
  const idRef = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ id: 1, role: 'assistant', text: dict.greeting }]);
  }, [dict.greeting]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: ++idRef.current, role: 'user', text: trimmed };
    const botReply: ChatMessage = {
      id: ++idRef.current,
      role: 'assistant',
      text: generateLocalReply(trimmed, lang),
    };
    setMessages((prev) => [...prev, userMsg, botReply]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-14 right-4 sm:right-5 z-[95] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label={dict.title}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[min(360px,calc(100vw-2rem))] rounded-2xl bg-[#0B1220]/95 backdrop-blur-2xl border border-border-strong shadow-[0_24px_70px_-20px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col max-h-[min(500px,70svh)]"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-border-subtle bg-white/[0.02] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-accent/15 border border-accent/35 flex items-center justify-center text-accent shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.9 4.8L19 9.5l-4.2 3.1 1.4 5.2-4.2-3-4.2 3 1.4-5.2L5 9.5l5.1-1.7L12 3z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <h2 className="text-sm font-display font-semibold text-text-primary leading-tight">
                    {dict.title}
                  </h2>
                  <p className="text-[10px] font-mono text-text-muted truncate">
                    {dict.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={dict.close}
                className="w-8 h-8 rounded-lg hover:bg-white/[0.06] flex items-center justify-center text-text-secondary hover:text-white transition-colors shrink-0"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-accent/20 border border-accent/35 text-text-primary rounded-br-sm'
                        : 'bg-white/[0.04] border border-border-subtle text-text-secondary rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Suggestions */}
            <div className="px-3.5 pb-2.5 flex flex-wrap gap-1.5 border-t border-border-subtle pt-2.5 bg-white/[0.01]">
              {dict.suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="px-2.5 py-1 rounded-full text-[11px] bg-white/[0.03] border border-border-subtle text-text-secondary hover:text-accent-bright hover:border-accent/40 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 border-t border-border-subtle flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={dict.placeholder}
                className="flex-1 min-w-0 rounded-xl bg-bg-primary/90 border border-border-subtle px-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="btn-primary px-3.5 py-2 rounded-xl text-xs shrink-0"
              >
                {dict.send}
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label={isOpen ? dict.close : dict.button_label}
        className="group flex items-center gap-2 px-3.5 sm:px-4 h-11 rounded-full bg-[#0F1726]/92 backdrop-blur-xl border border-border-accent/60 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.85),0_0_24px_-8px_rgba(125,211,252,0.45)] hover:border-accent text-text-primary transition-all duration-200 hover:-translate-y-0.5"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-50" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
        </span>
        <span className="text-xs font-medium tracking-tight hidden sm:inline">
          {dict.title}
        </span>
        <svg className="w-4 h-4 text-accent sm:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8m-8 4h5m-9 6l2.5-3.5H19a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v8.5a2 2 0 002 2V20z" />
        </svg>
      </button>
    </div>
  );
}
