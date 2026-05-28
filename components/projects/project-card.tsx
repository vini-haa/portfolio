'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/supabase/helpers';

export function ProjectCard({ project }: { project: Project }) {
  const t = useTranslations('projects');
  const locale = useLocale();

  const title = locale === 'pt' ? project.title_pt : project.title_en;
  const summary = locale === 'pt' ? project.summary_pt : project.summary_en;
  const result = locale === 'pt' ? project.result_pt : project.result_en;
  const year = new Date(project.created_at).getFullYear();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Link href={`/projects/${project.slug}`}>
        <article className="group relative p-6 rounded-xl border border-border bg-bg-secondary/30 hover:border-border-hover transition-colors duration-200 h-full">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-display text-text-muted">
                  {year}
                </span>
                {project.most_viewed && (
                  <span className="text-[10px] font-display uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                    {t('most_viewed')}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-display font-semibold mb-2 group-hover:text-accent transition-colors">
                {title}
              </h3>
              {summary && (
                <p className="text-sm text-text-secondary mb-3 line-clamp-2">
                  {summary}
                </p>
              )}
              {result && (
                <p className="text-sm text-accent/80 mb-4">
                  <span className="text-text-muted font-display text-xs mr-2">
                    {t('result')}:
                  </span>
                  {result}
                </p>
              )}
              {project.stack && project.stack.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-0.5 rounded-md bg-bg-tertiary text-text-secondary border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <ArrowUpRight
              size={20}
              className="text-text-muted group-hover:text-accent group-hover:translate-x-[3px] group-hover:-translate-y-[3px] transition-all duration-200 flex-shrink-0 mt-1"
            />
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
