import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { getSetting } from '@/lib/supabase/helpers';
import { ContactForm } from '@/components/contact/contact-form';
import { ArrowUpRight, Clock, MapPin, Mail } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('title') };
}

const links = [
  { name: 'GitHub', url: 'https://github.com/vini-haa' },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/vinicius-henrique-b61541274/',
  },
  { name: 'Upwork', url: 'https://www.upwork.com' },
];

export default async function ContactPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });

  const responseTime = (await getSetting('response_time')) ?? '< 24h';

  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
          {t('title')}
        </h1>
        <p className="text-text-secondary mb-12">{t('description')}</p>

        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          {/* Form */}
          <ContactForm />

          {/* Sidebar info */}
          <aside className="space-y-6">
            {/* Timezone */}
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-text-primary">{t('timezone')}</p>
              </div>
            </div>

            {/* Response time */}
            <div className="flex items-start gap-3">
              <Clock size={16} className="text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-text-muted font-display">
                  {t('response_time')}
                </p>
                <p className="text-sm text-text-primary">{responseTime}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <Mail size={16} className="text-accent mt-0.5 flex-shrink-0" />
              <a
                href="mailto:vhandrade.a@outlook.com"
                className="text-sm text-text-secondary hover:text-accent transition-colors"
              >
                vhandrade.a@outlook.com
              </a>
            </div>

            {/* Links */}
            <div className="pt-4 border-t border-border">
              <p className="text-xs text-text-muted font-display mb-3">
                {t('or_find_me')}
              </p>
              <div className="flex flex-wrap gap-2">
                {links.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg border border-border hover:border-border-hover text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.name}
                    <ArrowUpRight size={10} />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
