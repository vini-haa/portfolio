'use client';

import { useTranslations } from 'next-intl';
import type { Project } from '@/lib/supabase/helpers';
import { ProjectCard } from './project-card';

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const t = useTranslations('projects');

  if (projects.length === 0) {
    return (
      <p className="text-center text-text-secondary py-12">{t('empty')}</p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
