import { getDictionary } from '@/i18n/dictionaries';
import { HomeView } from '@/components/HomeView';

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang = lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
  const dict = await getDictionary(safeLang);

  return <HomeView lang={safeLang} dict={{ home: dict.home, social: dict.social }} />;
}
