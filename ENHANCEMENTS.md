# Optional Enhancements

Ideas and code snippets for taking your portfolio to the next level.

## Contact Form Integration

### Option 1: Formspree (Easiest)

1. Visit https://formspree.io
2. Create an account
3. Add endpoint to `Contact.tsx`:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  if (response.ok) {
    setIsSubmitted(true);
  }
};
```

### Option 2: SendGrid

```typescript
// Install: npm install @sendgrid/mail
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function POST(req) {
  const { name, email, message } = await req.json();

  await sgMail.send({
    to: 'your-email@example.com',
    from: 'noreply@yourdomain.com',
    subject: `New message from ${name}`,
    html: `<p>${message}</p><p>From: ${email}</p>`,
  });

  return Response.json({ success: true });
}
```

## Analytics & Tracking

### Google Analytics Setup

```typescript
// src/app/layout.tsx
import Script from 'next/script';

<Script
  strategy="afterInteractive"
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
/>
<Script
  id="gtag-init"
  strategy="afterInteractive"
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
    `,
  }}
/>
```

### Segment Event Tracking

Track link clicks and form submissions:

```typescript
// src/lib/analytics.ts
export function trackEvent(eventName: string, data?: object) {
  if (window.gtag) {
    window.gtag('event', eventName, data);
  }
}

// Usage
<a
  href="/projects"
  onClick={() => trackEvent('view_projects')}
>
  View Projects
</a>
```

## Dark/Light Mode Toggle

Create `src/components/ThemeToggle.tsx`:

```typescript
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    setIsDark(!isDark);
  };

  return (
    <motion.button
      onClick={toggleTheme}
      className="fixed bottom-8 right-8 p-3 glass rounded-full z-nav"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {isDark ? '🌙' : '☀️'}
    </motion.button>
  );
}
```

## Blog/Articles Section

Add `src/components/Blog.tsx`:

```typescript
'use client';

import { motion } from 'framer-motion';

const articles = [
  {
    id: 1,
    title: 'Article Title',
    excerpt: 'Brief description...',
    date: 'Jan 15, 2024',
    readTime: '5 min read',
    slug: 'article-title',
  },
];

export function Blog() {
  return (
    <section id="blog" className="py-32 px-6">
      <h2 className="text-display-sm font-bold mb-16">
        Latest <span className="gradient-text">Articles</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.map((article) => (
          <motion.a
            key={article.id}
            href={`/blog/${article.slug}`}
            className="glass rounded-lg p-6 hover:glass-lg transition"
          >
            <h3 className="text-heading-md font-bold mb-2">{article.title}</h3>
            <p className="text-silver/70 mb-4">{article.excerpt}</p>
            <div className="flex justify-between text-sm text-neon">
              <span>{article.date}</span>
              <span>{article.readTime}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
```

## Newsletter Signup

Add to Contact section:

```typescript
const handleNewsletterSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Using Mailchimp API
  const response = await fetch('/api/subscribe', {
    method: 'POST',
    body: JSON.stringify({ email: newsletterEmail }),
  });
  
  if (response.ok) {
    setNewsletterMessage('✓ Successfully subscribed!');
  }
};

<form onSubmit={handleNewsletterSubmit} className="flex gap-2">
  <input
    type="email"
    placeholder="your@email.com"
    className="flex-1 px-4 py-2 bg-black/50 border border-silver/20 rounded text-white"
  />
  <button className="px-6 py-2 bg-neon text-black font-bold rounded">
    Subscribe
  </button>
</form>
```

## Page Transitions

Install `npm install framer-motion`:

Create `src/lib/layout-transition.ts`:

```typescript
import { motion } from 'framer-motion';

export const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.5 } },
};
```

## Dark Mode for Settings

Create localStorage preferences:

```typescript
// src/hooks/useTheme.ts
import { useEffect, useState } from 'react';

export function useTheme() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) {
      setIsDark(saved === 'dark');
    }
  }, []);

  return { isDark };
}
```

## Smooth Page Scroll to Top

```typescript
// src/components/ScrollToTop.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    isVisible && (
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-8 right-8 p-3 glass rounded-full z-nav"
      >
        ↑
      </motion.button>
    )
  );
}
```

## Add OpenGraph Images

```typescript
// Create an API route for dynamic OG images
// src/app/api/og/route.tsx
import { ImageResponse } from 'next/og';

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(to bottom right, #000, #1a1a1a)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#e8e8e8',
          fontSize: 72,
          fontWeight: 'bold',
        }}
      >
        Premium Developer Portfolio
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
```

## Add Sitemap

Create `public/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com</loc>
    <lastmod>2024-01-01</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yourdomain.com#projects</loc>
    <lastmod>2024-01-01</lastmod>
    <priority>0.8</priority>
  </url>
</urlset>
```

## Add robots.txt

Create `public/robots.txt`:

```
User-agent: *
Allow: /
Sitemap: https://yourdomain.com/sitemap.xml
```

## Add JSON-LD Schema

```typescript
// src/app/layout.tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Your Name',
      url: 'https://yourdomain.com',
      jobTitle: 'Full Stack Developer',
      sameAs: [
        'https://twitter.com/yourprofile',
        'https://linkedin.com/in/yourprofile',
      ],
    }),
  }}
/>
```

## Advanced Animations

### Parallax Scroll Effect

```typescript
// src/components/ParallaxSection.tsx
'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

export function ParallaxSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <motion.div ref={ref} style={{ y }}>
      {/* Content */}
    </motion.div>
  );
}
```

### Mouse Follow Glow

```typescript
// src/components/MouseFollowGlow.tsx
'use client';

import { useEffect, useRef } from 'react';

export function MouseFollowGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!glowRef.current) return;
      glowRef.current.style.left = e.clientX + 'px';
      glowRef.current.style.top = e.clientY + 'px';
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed w-96 h-96 bg-neon/20 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0"
    />
  );
}
```

## Performance Monitoring

```typescript
// src/lib/performance.ts
export function initWebVitals() {
  if (typeof window === 'undefined') return;

  import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
    getCLS(console.log);
    getFID(console.log);
    getFCP(console.log);
    getLCP(console.log);
    getTTFB(console.log);
  });
}
```

## Accessibility Improvements

### Skip to Content Link

```typescript
<a href="#main-content" className="sr-only focus:not-sr-only">
  Skip to main content
</a>
```

### ARIA Labels

```typescript
<button
  aria-label="Close menu"
  onClick={() => setMenuOpen(false)}
>
  ✕
</button>
```

## Custom Cursor Enhancements

Track hover states:

```typescript
useEffect(() => {
  const handleMouseOver = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'A' || target.tagName === 'BUTTON') {
      // Change cursor style for interactive elements
      cursorRef.current?.classList.add('hover-interactive');
    }
  };

  window.addEventListener('mouseover', handleMouseOver);
  return () => window.removeEventListener('mouseover', handleMouseOver);
}, []);
```

## Advanced Form Validation

```typescript
// src/lib/validation.ts
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateForm(data: any): string[] {
  const errors: string[] = [];
  if (!data.name?.trim()) errors.push('Name required');
  if (!validateEmail(data.email)) errors.push('Valid email required');
  if (!data.message?.trim()) errors.push('Message required');
  return errors;
}
```

---

These enhancements are optional and can be added incrementally. Start with what adds the most value to your portfolio!
