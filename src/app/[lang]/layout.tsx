import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { MotionConfig } from 'framer-motion';
import '../globals.css';
import { siteConfig, type Locale } from '@/config/site';
import { getDictionary } from '@/i18n/dictionaries';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Snowfall } from '@/components/Snowfall';
import { SnowLayer } from '@/components/SnowLayer';
import { SmartAssistant } from '@/components/SmartAssistant';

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
  themeColor: '#060A12',
};

function resolveLocale(lang: string): Locale {
  return lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const safeLang = resolveLocale(lang);

  const titles: Record<Locale, string> = {
    uz: 'Kamronbek Qayumov — BEKDEV | Full-Stack & Frontend Dasturchi',
    en: 'Kamronbek Qayumov — BEKDEV | Full-Stack & Frontend Developer',
    ru: 'Камронбек Каюмов — BEKDEV | Full-Stack & Frontend Разработчик',
  };

  const descriptions: Record<Locale, string> = {
    uz: 'BEKDEV qishki ko‘p sahifali dasturchi portfoliosi: React, Next.js, TypeScript, Node.js va Python/Django asosidagi veb-ilovalar.',
    en: siteConfig.description,
    ru: 'Зимнее многостраничное портфолио BEKDEV: веб-приложения на React, Next.js, TypeScript, Node.js и Python/Django.',
  };

  return {
    title: {
      default: titles[safeLang],
      template: `%s | ${siteConfig.shortName}`,
    },
    description: descriptions[safeLang],
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: `/${safeLang}`,
      languages: {
        uz: '/uz',
        en: '/en',
        ru: '/ru',
      },
    },
    keywords: [
      'Kamronbek Qayumov',
      'BEKDEV',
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
      url: `${siteConfig.url}/${safeLang}`,
      title: titles[safeLang],
      description: descriptions[safeLang],
      siteName: `${siteConfig.name} (${siteConfig.shortName})`,
    },
    twitter: {
      card: 'summary_large_image',
      title: titles[safeLang],
      description: descriptions[safeLang],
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
  const safeLang = resolveLocale(lang);
  const dict = await getDictionary(safeLang);

  return (
    <html
      lang={safeLang}
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg-primary text-text-primary antialiased selection:bg-accent/30 selection:text-white overflow-x-clip">
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen flex flex-col bg-bg-primary text-text-primary">
            <ScrollProgress />
            <Snowfall />
            <Navbar dict={dict.nav} lang={safeLang} />

            <main className="flex-1">{children}</main>

            <Footer
              dict={dict.footer}
              navDict={dict.nav}
              socialDict={dict.social}
              lang={safeLang}
            />
            <SnowLayer dict={dict.snow} />
            <SmartAssistant lang={safeLang} dict={dict.assistant} />
          </div>
        </MotionConfig>
      </body>
    </html>
  );
}
