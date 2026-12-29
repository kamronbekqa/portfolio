'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site';
import { TechIcon } from './TechIcon';

interface ContactProps {
  dict: Record<string, string>;
  social: {
    telegram: string;
    telegram_handle: string;
    telegram_note: string;
    instagram: string;
    instagram_status: string;
    instagram_note: string;
    github: string;
    github_handle: string;
    github_note: string;
  };
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'unconfigured' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ dict, social }: ContactProps) {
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
      // Ignore clipboard failure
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
    <section className="relative pt-32 pb-24 px-5 sm:px-6 lg:px-8 bg-bg-primary min-h-[80svh] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full bg-accent/[0.08] blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-14"
        >
          <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
          <h1 className="section-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            {dict.title}
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {dict.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left — Verified Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="lg:col-span-5 space-y-4"
          >
            <h2 className="text-xs font-mono uppercase tracking-wider text-text-muted px-1">
              {dict.channels_title}
            </h2>

            {/* Telegram Card */}
            <div className="surface-card surface-card-interactive rounded-2xl p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-accent/15 border border-accent/35 flex items-center justify-center text-accent shrink-0">
                    <TechIcon name="Telegram" className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-text-primary">{social.telegram}</h3>
                    <p className="font-mono text-xs text-accent mt-0.5">{social.telegram_handle}</p>
                    <p className="text-xs text-text-muted mt-1.5">{social.telegram_note}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText('telegram', siteConfig.social.telegram)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-text-secondary bg-white/[0.03] border border-border-subtle hover:border-border-strong shrink-0"
                >
                  {copiedKey === 'telegram' ? dict.copied : dict.copy}
                </button>
              </div>
              <a
                href={siteConfig.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full py-2.5 rounded-xl text-xs"
              >
                <span>{dict.telegram_cta}</span>
                <span>↗</span>
              </a>
            </div>

            {/* Instagram Unlinked Card */}
            <div
              aria-disabled="true"
              className="surface-card rounded-2xl p-6 border-dashed opacity-75"
            >
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 rounded-xl bg-white/[0.03] border border-border-subtle flex items-center justify-center text-text-muted shrink-0">
                  <TechIcon name="Instagram" className="w-5 h-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-text-secondary">{social.instagram}</h3>
                    <span className="px-2 py-0.5 rounded-full text-[9.5px] font-mono uppercase bg-white/[0.04] border border-border-subtle text-text-muted">
                      {social.instagram_status}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted mt-1.5 leading-relaxed">
                    {social.instagram_note}
                  </p>
                </div>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="surface-card rounded-2xl p-6 flex items-center justify-between gap-4">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 group min-w-0"
              >
                <span className="w-10 h-10 rounded-xl bg-white/[0.04] border border-border-strong flex items-center justify-center text-text-primary group-hover:text-accent transition-colors shrink-0">
                  <TechIcon name="GitHub" className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="font-display font-semibold text-sm text-text-primary group-hover:text-accent-bright transition-colors">
                    {social.github}
                  </div>
                  <div className="font-mono text-xs text-text-muted truncate">
                    github.com/{siteConfig.githubHandle}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={() => copyText('github', siteConfig.social.github)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-text-secondary bg-white/[0.03] border border-border-subtle hover:border-border-strong shrink-0"
              >
                {copiedKey === 'github' ? dict.copied : dict.copy}
              </button>
            </div>

            <p className="text-xs text-text-muted leading-relaxed px-1 pt-1">
              {dict.email_note}
            </p>
          </motion.div>

          {/* Right — Validated Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 surface-card rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <h2 className="font-display text-xl sm:text-2xl font-bold text-text-primary mb-6">
              {dict.form_title}
            </h2>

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
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder={dict.form_name_placeholder}
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl bg-bg-primary/85 border px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/75 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all ${
                      errors.name ? 'border-rose-500/70' : 'border-border-subtle'
                    }`}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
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
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder={dict.form_email_placeholder}
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl bg-bg-primary/85 border px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/75 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all ${
                      errors.email ? 'border-rose-500/70' : 'border-border-subtle'
                    }`}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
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
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder={dict.form_message_placeholder}
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full rounded-xl bg-bg-primary/85 border px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted/75 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-y min-h-[140px] ${
                    errors.message ? 'border-rose-500/70' : 'border-border-subtle'
                  }`}
                />
                {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
              </div>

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
                      href={siteConfig.social.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary px-3.5 py-2 rounded-lg text-xs"
                    >
                      <TechIcon name="Telegram" className="w-3.5 h-3.5 text-accent" />
                      <span>{social.telegram_handle}</span>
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
                {status === 'submitting' ? dict.form_sending : dict.form_submit}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
