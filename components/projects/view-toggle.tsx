'use client';

import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { useSearchParams } from 'next/navigation';
import { LayoutGrid, List } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ViewToggle() {
  const t = useTranslations('projects');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const view = searchParams.get('view') ?? 'grid';
  const category = searchParams.get('category');

  function setView(v: string) {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (v !== 'grid') params.set('view', v);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <div className="flex items-center border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setView('grid')}
        className={cn(
          'p-2 transition-colors',
          view === 'grid'
            ? 'bg-accent/10 text-accent'
            : 'text-text-secondary hover:text-text-primary'
        )}
        title={t('grid')}
      >
        <LayoutGrid size={16} />
      </button>
      <button
        onClick={() => setView('timeline')}
        className={cn(
          'p-2 transition-colors',
          view === 'timeline'
            ? 'bg-accent/10 text-accent'
            : 'text-text-secondary hover:text-text-primary'
        )}
        title={t('timeline')}
      >
        <List size={16} />
      </button>
    </div>
  );
}
