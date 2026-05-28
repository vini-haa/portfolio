'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { cn } from '@/lib/utils';

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(newLocale: 'pt' | 'en') {
    router.replace(pathname, { locale: newLocale });
  }

  return (
    <div className="flex items-center border border-border rounded-md overflow-hidden text-xs font-display">
      <button
        onClick={() => switchLocale('pt')}
        className={cn(
          'px-2 py-1 transition-colors',
          locale === 'pt'
            ? 'bg-accent text-bg-primary'
            : 'text-text-secondary hover:text-text-primary'
        )}
      >
        PT
      </button>
      <button
        onClick={() => switchLocale('en')}
        className={cn(
          'px-2 py-1 transition-colors',
          locale === 'en'
            ? 'bg-accent text-bg-primary'
            : 'text-text-secondary hover:text-text-primary'
        )}
      >
        EN
      </button>
    </div>
  );
}
