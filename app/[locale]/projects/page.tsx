import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { getProjects } from '@/lib/supabase/helpers';
import { CategoryFilter } from '@/components/projects/category-filter';
import { ViewToggle } from '@/components/projects/view-toggle';
import { ProjectsGrid } from '@/components/projects/projects-grid';
import { ProjectsTimeline } from '@/components/projects/projects-timeline';
import type { Metadata } from 'next';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'projects' });
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function ProjectsPage({
  params: { locale },
  searchParams,
}: {
  params: { locale: string };
  searchParams: { category?: string; view?: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'projects' });

  const category = searchParams.category;
  const view = searchParams.view ?? 'grid';
  const projects = await getProjects(category);

  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
          {t('title')}
        </h1>
        <p className="text-text-secondary mb-8">{t('description')}</p>

        <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
          <CategoryFilter />
          <ViewToggle />
        </div>

        {view === 'timeline' ? (
          <ProjectsTimeline projects={projects} />
        ) : (
          <ProjectsGrid projects={projects} />
        )}
      </div>
    </section>
  );
}
