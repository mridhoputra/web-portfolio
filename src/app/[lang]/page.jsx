import { notFound } from 'next/navigation';
import HeroSection from '@/components/sections/hero';
import ContactSection from '@/components/sections/contact';
import AboutMeSection from '@/components/sections/about-me';
import SkillsSection from '@/components/sections/skills';
import ExperienceSection from '@/components/sections/experiences';
import WorkSection from '@/components/sections/work';
import { getMessages, languages } from '@/i18n/content';

export function generateStaticParams() { return languages.map((lang) => ({ lang })); }
export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!languages.includes(lang)) return {};
  const t = getMessages(lang);
  return { title: t.title, description: t.description, alternates: { canonical: `/${lang}`, languages: { id: '/id', en: '/en', 'x-default': '/id' } }, openGraph: { locale: lang === 'id' ? 'id_ID' : 'en_US', title: t.title, description: t.description } };
}

export default async function Home({ params }) {
  const { lang } = await params;
  if (!languages.includes(lang)) notFound();
  return <><HeroSection lang={lang} /><AboutMeSection lang={lang} /><SkillsSection lang={lang} /><ExperienceSection lang={lang} /><WorkSection lang={lang} /><ContactSection lang={lang} /></>;
}
