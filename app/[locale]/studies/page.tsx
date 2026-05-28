import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { getStudies, estimateReadingTime } from '@/lib/supabase/helpers';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'studies' });
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function StudiesPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'studies' });
  const studies = await getStudies();

  return (
    <section className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
          {t('title')}
        </h1>
        <p className="text-text-secondary mb-12">{t('description')}</p>

        {studies.length === 0 ? (
          <p className="text-center text-text-secondary py-12">
            {t('empty')}
          </p>
        ) : (
          <div className="space-y-1">
            {studies.map((study) => {
              const title =
                locale === 'pt' ? study.title_pt : study.title_en;
              const body =
                locale === 'pt' ? study.body_pt : study.body_en;
              const readTime = estimateReadingTime(body);
              const date = new Date(study.created_at).toLocaleDateString(
                locale === 'pt' ? 'pt-BR' : 'en-US',
                { year: 'numeric', month: 'short', day: 'numeric' }
              );

              return (
                <Link
                  key={study.id}
                  href={`/${locale}/studies/${study.slug}`}
                  className="group flex items-start justify-between gap-4 p-4 -mx-4 rounded-lg hover:bg-bg-secondary/50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display font-semibold mb-1 group-hover:text-accent transition-colors">
                      {title}
                    </h2>
                    <div className="flex items-center gap-3 text-xs text-text-muted">
                      <time>{date}</time>
                      <span>·</span>
                      <span>
                        {readTime} {t('min_read')}
                      </span>
                    </div>
                    {study.tags && study.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {study.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-bg-tertiary text-text-secondary border border-border"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-text-muted group-hover:text-accent transition-colors flex-shrink-0 mt-1"
                  />
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
