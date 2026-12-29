import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { MotionConfig } from 'framer-motion';
import '../globals.css';
import { siteConfig } from '@/config/site';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#08090D',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  const titles: Record<string, string> = {
    uz: 'Kamronbek Qayumov — Full-Stack & Frontend Dasturchi',
    en: 'Kamronbek Qayumov — Full-Stack & Frontend Developer',
    ru: 'Kamronbek Qayumov — Full-Stack & Frontend Разработчик',
  };

  const descriptions: Record<string, string> = {
    uz: 'Kamronbek Qayumovning shaxsiy portfoliosi: React, Next.js, TypeScript, Node.js va Python/Django asosidagi zamonaviy veb-ilovalar.',
    en: siteConfig.description,
    ru: 'Портфолио Камронбека Каюмова: современные веб-приложения на React, Next.js, TypeScript, Node.js и Python/Django.',
  };

  const resolvedTitle = titles[lang] || titles.en;
  const resolvedDescription = descriptions[lang] || descriptions.en;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: `/${lang}`,
      languages: {
        uz: '/uz',
        en: '/en',
        ru: '/ru',
      },
    },
    keywords: [
      'Kamronbek Qayumov',
      'Full-Stack Developer',
      'Frontend Developer',
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Django',
      'Portfolio',
    ],
    authors: [{ name: siteConfig.name, url: siteConfig.social.github }],
    openGraph: {
      type: 'website',
      url: `${siteConfig.url}/${lang}`,
      title: resolvedTitle,
      description: resolvedDescription,
      siteName: siteConfig.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description: resolvedDescription,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <html
      lang={lang}
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg-primary text-text-primary antialiased selection:bg-accent/30 selection:text-white">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
