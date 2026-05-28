import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import localFont from 'next/font/local';
import { Header } from '@/components/shared/header';
import { Footer } from '@/components/shared/footer';
import '@/app/globals.css';

const geistSans = localFont({
  src: '../fonts/GeistVF.woff2',
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = localFont({
  src: '../fonts/GeistMonoVF.woff2',
  variable: '--font-geist-mono',
  display: 'swap',
});

const locales = ['pt', 'en'] as const;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://viniandrade.dev';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const messages = await getMessages();
  const meta = (messages as Record<string, Record<string, string>>).metadata;
  const altLocale = locale === 'pt' ? 'en' : 'pt';

  return {
    title: {
      default: meta.title,
      template: `%s | Vinicius Andrade`,
    },
    description: meta.description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        'pt-BR': `${siteUrl}/pt`,
        en: `${siteUrl}/en`,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${siteUrl}/${locale}`,
      siteName: 'Vinicius Andrade',
      locale: locale === 'pt' ? 'pt_BR' : 'en_US',
      alternateLocale: altLocale === 'pt' ? 'pt_BR' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as (typeof locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  return (
    <html lang={locale} className="">
      <head>
        {supabaseUrl && (
          <link rel="preconnect" href={supabaseUrl} />
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-body antialiased bg-bg-primary text-text-primary`}
      >
        <NextIntlClientProvider messages={messages}>
          {/* Skip to content */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-bg-primary focus:rounded-lg"
          >
            Skip to content
          </a>
          <div className="relative min-h-screen flex flex-col">
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
