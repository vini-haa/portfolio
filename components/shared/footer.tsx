import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-text-primary px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-xs text-text-muted">
        <p>&copy; {year} Vinicius Andrade. {t('rights')}</p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/vini-haa" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/vinicius-henrique-b61541274/" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent transition-colors">LinkedIn</a>
          <a href="mailto:vhandrade.a@outlook.com" className="text-text-secondary hover:text-accent transition-colors">Email</a>
          <a href="https://www.upwork.com" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent transition-colors">Upwork</a>
        </div>
      </div>
    </footer>
  );
}
