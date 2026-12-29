import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Portfolio | Premium Developer',
  description: 'Ultra-premium developer portfolio website showcasing elite design and engineering.',
  keywords: ['developer', 'portfolio', 'design', 'engineering', 'frontend'],
  authors: [{ name: 'Portfolio Owner' }],
  openGraph: {
    type: 'website',
    url: 'https://portfolio.example.com',
    title: 'Premium Developer Portfolio',
    description: 'Showcase of exceptional design and engineering excellence.',
    images: [{ url: '/og-image.png' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

// Inline script to prevent FOUC (flash of unstyled content) on theme
const themeScript = `
  (function() {
    try {
      var t = localStorage.getItem('portfolio-theme');
      if (t === 'light') {
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.add('dark');
      }
    } catch(e) {
      document.documentElement.classList.add('dark');
    }
  })();
`;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <html lang={lang} className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-slate-50 text-slate-800 dark:bg-[#0a0c1a] dark:text-zinc-100 transition-colors duration-500">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
