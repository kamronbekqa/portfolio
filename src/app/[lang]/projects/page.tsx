import type { Metadata } from 'next';
import { getDictionary } from '@/i18n/dictionaries';
import { Projects } from '@/components/Projects';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const safeLang = lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
  const dict = await getDictionary(safeLang);

  return {
    title: dict.projects.title,
    description: dict.projects.subtitle,
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang = lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
  const dict = await getDictionary(safeLang);

  return <Projects dict={dict.projects} />;
}
