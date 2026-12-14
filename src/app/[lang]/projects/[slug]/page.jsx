import { notFound } from 'next/navigation';
import ProjectDetailClient from './project-detail-client';
import { PROJECT_SECTIONS } from '@/data/projects';
import { getMessages, languages } from '@/i18n/content';

const projects = PROJECT_SECTIONS.flatMap((section) => section.projects);

export function generateStaticParams() {
  return languages.flatMap((lang) => projects.map(({ slug }) => ({ lang, slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project || !languages.includes(lang)) return {};
  const t = getMessages(lang);
  return {
    title: `${project.title} | ${t.title}`,
    description: project.shortDescription,
    alternates: {
      canonical: `/${lang}/projects/${slug}`,
      languages: { id: `/id/projects/${slug}`, en: `/en/projects/${slug}`, 'x-default': `/id/projects/${slug}` },
    },
  };
}

export default async function ProjectPage({ params }) {
  const { lang, slug } = await params;
  if (!languages.includes(lang) || !projects.some((project) => project.slug === slug)) notFound();
  return <ProjectDetailClient lang={lang} slug={slug} />;
}
