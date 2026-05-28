import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getProjectBySlug, getNextProject } from '@/lib/supabase/helpers';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const project = await getProjectBySlug(slug);
  if (!project) return { title: 'Not Found' };

  const title = locale === 'pt' ? project.title_pt : project.title_en;
  const description =
    locale === 'pt' ? project.summary_pt : project.summary_en;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://viniandrade.dev';

  return {
    title,
    description: description ?? undefined,
    alternates: {
      canonical: `${siteUrl}/${locale}/projects/${slug}`,
      languages: {
        'pt-BR': `${siteUrl}/pt/projects/${slug}`,
        en: `${siteUrl}/en/projects/${slug}`,
      },
    },
    openGraph: {
      title,
      description: description ?? undefined,
      url: `${siteUrl}/${locale}/projects/${slug}`,
      images: project.screenshot ? [{ url: project.screenshot }] : undefined,
    },
  };
}

export default async function ProjectPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'projects' });

  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const title = locale === 'pt' ? project.title_pt : project.title_en;
  const body = locale === 'pt' ? project.body_pt : project.body_en;
  const result = locale === 'pt' ? project.result_pt : project.result_en;
  const nextProject = await getNextProject(project.order_index);

  return (
    <article className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          href={`/${locale}/projects`}
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          {t('back')}
        </Link>

        {/* Screenshot */}
        {project.screenshot && (
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border mb-8">
            <Image
              src={project.screenshot}
              alt={title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
          {title}
        </h1>

        {/* Stack chips */}
        {project.stack && project.stack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2.5 py-1 rounded-md bg-bg-tertiary text-text-secondary border border-border"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Result highlight */}
        {result && (
          <div className="p-4 rounded-lg border border-accent/20 bg-accent/5 mb-8">
            <span className="text-xs font-display uppercase tracking-wider text-text-muted">
              {t('result')}
            </span>
            <p className="text-accent mt-1">{result}</p>
          </div>
        )}

        {/* External links */}
        {(project.demo_url || project.github_url) && (
          <div className="flex gap-4 mb-8">
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-border hover:border-border-hover text-text-secondary hover:text-text-primary transition-colors"
              >
                <ExternalLink size={14} />
                {t('demo')}
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-border hover:border-border-hover text-text-secondary hover:text-text-primary transition-colors"
              >
                <Github size={14} />
                {t('source')}
              </a>
            )}
          </div>
        )}

        {/* Body */}
        {body && (
          <div
            className="prose prose-invert prose-sm max-w-none
              prose-headings:font-display prose-headings:text-text-primary
              prose-p:text-text-secondary prose-p:leading-relaxed
              prose-a:text-accent prose-a:no-underline hover:prose-a:underline
              prose-code:text-accent prose-code:bg-bg-tertiary prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
              prose-pre:bg-bg-secondary prose-pre:border prose-pre:border-border
              prose-strong:text-text-primary
              prose-li:text-text-secondary
              mb-12"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        )}

        {/* Next project */}
        {nextProject && (
          <div className="border-t border-border pt-8">
            <Link
              href={`/${locale}/projects/${nextProject.slug}`}
              className="group flex items-center justify-between p-4 rounded-lg border border-border hover:border-border-hover transition-colors"
            >
              <div>
                <span className="text-xs text-text-muted font-display">
                  {t('next_project')}
                </span>
                <p className="font-display font-semibold group-hover:text-accent transition-colors">
                  {locale === 'pt'
                    ? nextProject.title_pt
                    : nextProject.title_en}
                </p>
              </div>
              <ArrowRight
                size={18}
                className="text-text-muted group-hover:text-accent transition-colors"
              />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
