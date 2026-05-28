import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getStudyBySlug, estimateReadingTime } from '@/lib/supabase/helpers';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const study = await getStudyBySlug(slug);
  if (!study) return { title: 'Not Found' };

  const title = locale === 'pt' ? study.title_pt : study.title_en;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://viniandrade.dev';

  return {
    title,
    alternates: {
      canonical: `${siteUrl}/${locale}/studies/${slug}`,
      languages: {
        'pt-BR': `${siteUrl}/pt/studies/${slug}`,
        en: `${siteUrl}/en/studies/${slug}`,
      },
    },
  };
}

export default async function StudyPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'studies' });

  const study = await getStudyBySlug(slug);
  if (!study) notFound();

  const title = locale === 'pt' ? study.title_pt : study.title_en;
  const body = locale === 'pt' ? study.body_pt : study.body_en;
  const readTime = estimateReadingTime(body);
  const date = new Date(study.created_at).toLocaleDateString(
    locale === 'pt' ? 'pt-BR' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <article className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          href={`/${locale}/studies`}
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          {t('back')}
        </Link>

        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
          {title}
        </h1>

        <div className="flex items-center gap-3 text-sm text-text-muted mb-2">
          <time>{date}</time>
          <span>·</span>
          <span>
            {readTime} {t('min_read')}
          </span>
        </div>

        {/* Tags */}
        {study.tags && study.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-md bg-bg-tertiary text-text-secondary border border-border"
              >
                {tag}
              </span>
            ))}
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
              prose-li:text-text-secondary"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        )}
      </div>
    </article>
  );
}
