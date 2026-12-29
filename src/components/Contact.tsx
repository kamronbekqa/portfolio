'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site';
import { TechIcon } from './TechIcon';

interface ContactProps {
  dict: Record<string, string>;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'unconfigured' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ dict }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard failures gracefully
    }
  };

  const validate = () => {
    const next: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) next.name = dict.err_name;
    if (!EMAIL_RE.test(email.trim())) next.email = dict.err_email;
    if (message.trim().length < 10) next.message = dict.err_message;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (response.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        setErrors({});
        return;
      }

      if (response.status === 503) {
        setStatus('unconfigured');
        return;
      }

      setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  const formattedMessage = `Name: ${name}\nEmail: ${email}\n\n${message}`;

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-28 lg:py-32 px-5 sm:px-6 lg:px-8 bg-bg-primary overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-accent/[0.08] blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left — Heading & Verified Channels */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
          <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-5">
            {dict.title}
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-8">
            {dict.subtitle}
          </p>

          <div className="surface-card rounded-2xl p-6 space-y-5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted">
              {dict.channels_title}
            </h3>

            {/* Status */}
            <div className="flex items-start gap-3 pb-4 border-b border-border-subtle">
              <span className="w-2.5 h-2.5 rounded-full bg-accent-cool mt-1.5 shrink-0 animate-pulse-subtle" />
              <div>
                <div className="text-[11px] font-mono uppercase text-text-muted">
                  {dict.availability_label}
                </div>
                <div className="text-sm text-text-primary mt-0.5">
                  {dict.availability_value}
                </div>
              </div>
            </div>

            {/* GitHub */}
            <div className="flex items-center justify-between gap-3">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group min-w-0"
              >
                <span className="w-9 h-9 rounded-lg bg-white/[0.04] border border-border-subtle flex items-center justify-center text-text-primary group-hover:border-accent/40 group-hover:text-accent-bright transition-colors shrink-0">
                  <TechIcon name="GitHub" className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-text-muted">{dict.github_label}</div>
                  <div className="text-sm text-text-primary truncate group-hover:text-accent-bright transition-colors">
                    github.com/{siteConfig.githubHandle}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={() => copyText('github', siteConfig.social.github)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-text-secondary bg-white/[0.03] border border-border-subtle hover:border-border-strong hover:text-text-primary transition-colors shrink-0"
              >
                {copiedKey === 'github' ? dict.copied : dict.copy}
              </button>
            </div>

            {/* Portfolio Live Site */}
            <div className="flex items-center justify-between gap-3">
              <a
                href={siteConfig.social.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group min-w-0"
              >
                <span className="w-9 h-9 rounded-lg bg-white/[0.04] border border-border-subtle flex items-center justify-center text-text-primary group-hover:border-accent/40 group-hover:text-accent-bright transition-colors shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-text-muted">{dict.portfolio_label}</div>
                  <div className="text-sm text-text-primary truncate group-hover:text-accent-bright transition-colors">
                    portfoliobekdev.netlify.app
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={() => copyText('site', siteConfig.social.portfolio)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-text-secondary bg-white/[0.03] border border-border-subtle hover:border-border-strong hover:text-text-primary transition-colors shrink-0"
              >
                {copiedKey === 'site' ? dict.copied : dict.copy}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 lg:p-10"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">
                  {dict.form_name}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder={dict.form_name_placeholder}
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full rounded-xl bg-bg-primary/80 border px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all ${
                    errors.name ? 'border-rose-500/70' : 'border-border-subtle'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">
                  {dict.form_email}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder={dict.form_email_placeholder}
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full rounded-xl bg-bg-primary/80 border px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all ${
                    errors.email ? 'border-rose-500/70' : 'border-border-subtle'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-text-secondary mb-2">
                {dict.form_message}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder={dict.form_message_placeholder}
                aria-invalid={Boolean(errors.message)}
                className={`w-full rounded-xl bg-bg-primary/80 border px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-y min-h-[132px] ${
                  errors.message ? 'border-rose-500/70' : 'border-border-subtle'
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            {/* Honest Status Messages */}
            {status === 'success' && (
              <div role="status" className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-sm text-emerald-300">
                {dict.status_success}
              </div>
            )}

            {status === 'unconfigured' && (
              <div role="alert" className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-4 text-sm text-amber-200 space-y-3">
                <p className="leading-relaxed">{dict.status_unconfigured}</p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => copyText('msg', formattedMessage)}
                    className="btn-secondary px-3.5 py-2 rounded-lg text-xs"
                  >
                    {copiedKey === 'msg' ? dict.message_copied : dict.copy_message}
                  </button>
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary px-3.5 py-2 rounded-lg text-xs"
                  >
                    <TechIcon name="GitHub" className="w-3.5 h-3.5" />
                    <span>{dict.github_label}</span>
                  </a>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div role="alert" className="rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
                {dict.status_error}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary w-full py-3.5 px-6 rounded-xl text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
                    <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <span>{dict.form_sending}</span>
                </>
              ) : (
                <>
                  <span>{dict.form_submit}</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
