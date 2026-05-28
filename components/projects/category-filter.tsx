'use client';

import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';

const categories = [
  'all',
  'dashboard',
  'automation',
  'saas',
  'ai',
  'tool',
] as const;

export function CategoryFilter() {
  const t = useTranslations('projects');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = searchParams.get('category') ?? 'all';
  const view = searchParams.get('view') ?? 'grid';

  function setCategory(cat: string) {
    const params = new URLSearchParams();
    if (cat !== 'all') params.set('category', cat);
    if (view !== 'grid') params.set('view', view);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const label = cat === 'all' ? t('all') : t(`categories.${cat}`);
        const active = current === cat;
        return (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              'px-3 py-1.5 text-sm rounded-lg border transition-colors duration-200 font-display',
              active
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border text-text-secondary hover:border-border-hover hover:text-text-primary'
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
