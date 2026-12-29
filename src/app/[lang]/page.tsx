import { getDictionary } from '@/i18n/dictionaries';
import { Navbar } from '@/components/Navbar';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { Experience } from '@/components/Experience';
import { Technologies } from '@/components/Technologies';
import { Process } from '@/components/Process';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default async function Home({
  params,
}: {
  params: Promise<{ lang: 'en' | 'ru' | 'uz' }>;
}) {
  const { lang } = await params;
  const safeLang = lang === 'en' || lang === 'ru' || lang === 'uz' ? lang : 'uz';
  const dict = await getDictionary(safeLang);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary overflow-x-clip">
      <ScrollProgress />
      <Navbar dict={dict.navigation} lang={safeLang} />

      <main>
        <Hero dict={dict.hero} />
        <About dict={dict.about} />
        <Skills dict={dict.skills} />
        <Projects dict={dict.projects} />
        <Experience dict={dict.journey} />
        <Technologies dict={dict.technologies} />
        <Process dict={dict.process} />
        <FAQ dict={dict.faq} />
        <Contact dict={dict.contact} />
      </main>

      <Footer dict={dict.footer} navDict={dict.navigation} lang={safeLang} />
    </div>
  );
}
