'use client';

import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/supabase/helpers';

export function ProjectsTimeline({ projects }: { projects: Project[] }) {
  const t = useTranslations('projects');
  const locale = useLocale();

  if (projects.length === 0) {
    return (
      <p className="text-center text-text-secondary py-12">{t('empty')}</p>
    );
  }

  const grouped = projects.reduce<Record<number, Project[]>>((acc, p) => {
    const year = new Date(p.created_at).getFullYear();
    if (!acc[year]) acc[year] = [];
    acc[year].push(p);
    return acc;
  }, {});

  const years = Object.keys(grouped)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />

      <div className="space-y-10">
        {years.map((year) => (
          <div key={year}>
            {/* Year label */}
            <div className="flex items-center gap-4 mb-4">
              <div className="relative z-10 w-[15px] h-[15px] rounded-full border-2 border-accent bg-bg-primary" />
              <span className="text-lg font-display font-bold text-text-primary">
                {year}
              </span>
            </div>

            {/* Projects for this year */}
            <div className="ml-8 space-y-4">
              {grouped[year].map((project) => {
                const title =
                  locale === 'pt' ? project.title_pt : project.title_en;
                const summary =
                  locale === 'pt'
                    ? project.summary_pt
                    : project.summary_en;

                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Link href={`/projects/${project.slug}`}>
                      <article className="group p-4 rounded-lg border border-border bg-bg-secondary/30 hover:border-border-hover transition-colors duration-200">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-base font-display font-semibold group-hover:text-accent transition-colors">
                                {title}
                              </h3>
                              {project.most_viewed && (
                                <span className="text-[10px] font-display uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                                  {t('most_viewed')}
                                </span>
                              )}
                            </div>
                            {summary && (
                              <p className="text-sm text-text-secondary line-clamp-1">
                                {summary}
                              </p>
                            )}
                            {project.stack && project.stack.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mt-2">
                                {project.stack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="text-[11px] px-1.5 py-0.5 rounded bg-bg-tertiary text-text-muted border border-border"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <ArrowUpRight
                            size={16}
                            className="text-text-muted group-hover:text-accent group-hover:translate-x-[3px] group-hover:-translate-y-[3px] transition-all duration-200 flex-shrink-0 mt-0.5"
                          />
                        </div>
                      </article>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
