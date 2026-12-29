import type { Metadata } from 'next';
import { getDictionary } from '@/i18n/dictionaries';
import { AboutView } from '@/components/AboutView';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const safeLang = lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
  const dict = await getDictionary(safeLang);

  return {
    title: dict.about.title,
    description: dict.about.subtitle,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang = lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
  const dict = await getDictionary(safeLang);

  return <AboutView dict={dict.about} />;
}
