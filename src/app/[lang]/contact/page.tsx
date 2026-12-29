import type { Metadata } from 'next';
import { getDictionary } from '@/i18n/dictionaries';
import { Contact } from '@/components/Contact';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const safeLang = lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
  const dict = await getDictionary(safeLang);

  return {
    title: dict.contact.title,
    description: dict.contact.subtitle,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang = lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
  const dict = await getDictionary(safeLang);

  return <Contact dict={dict.contact} social={dict.social} />;
}
