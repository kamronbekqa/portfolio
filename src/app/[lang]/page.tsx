import { getDictionary } from '@/i18n/dictionaries';
import { Cursor } from '@/components/Cursor';
import { Navbar } from '@/components/Navbar';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Services } from '@/components/Services';
import { Projects } from '@/components/Projects';
import { Experience } from '@/components/Experience';
import { Technologies } from '@/components/Technologies';
import { Process } from '@/components/Process';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default async function Home({
  params,
}: {
  params: Promise<{ lang: 'en' | 'ru' | 'uz' }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="relative overflow-x-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-[#0a0c1a] dark:via-[#0e1025] dark:to-[#0a0c1a] transition-colors duration-500">
      {/* Ambient background lighting effect */}
      <div className="pointer-events-none fixed inset-0 flex justify-center">
        <div className="absolute top-[-20%] h-[500px] w-[500px] rounded-full bg-indigo-300/[0.06] dark:bg-indigo-500/10 blur-[120px]" />
        <div className="absolute top-[40%] right-[-10%] h-[400px] w-[400px] rounded-full bg-purple-300/[0.06] dark:bg-purple-500/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-blue-300/[0.06] dark:bg-blue-500/10 blur-[120px]" />
      </div>

      <Cursor />
      <ScrollProgress />
      <Navbar dict={dict.navigation} lang={lang} />

      <Hero dict={dict} />
      <About dict={dict.about} />
      <Skills dict={dict.skills} />
      <Services dict={dict.services} />
      <Projects dict={dict.projects} />
      <Experience dict={dict.experience} />
      <Technologies dict={dict.technologies} />
      <Process dict={dict.process} />
      <Testimonials dict={dict.testimonials} />
      <FAQ dict={dict.faq} />
      <Contact dict={dict.contact} />
      <Footer dict={dict.footer} />
    </main>
  );
}
