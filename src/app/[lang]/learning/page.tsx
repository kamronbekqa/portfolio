import type { Metadata } from 'next';
import { getDictionary } from '@/i18n/dictionaries';
import { LearningView } from '@/components/LearningView';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const safeLang = lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
  const dict = await getDictionary(safeLang);

  return {
    title: dict.learning.title,
    description: dict.learning.subtitle,
  };
}

export default async function LearningPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang = lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
  const dict = await getDictionary(safeLang);

  return <LearningView dict={dict.learning} />;
}
