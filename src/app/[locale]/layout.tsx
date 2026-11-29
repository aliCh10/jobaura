import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import type {ReactNode} from 'react';
import {BackToTop} from '@/components/layout/BackToTop';
import {FloatingContact} from '@/components/layout/FloatingContact';
import {Footer} from '@/components/layout/Footer';
import {Navbar} from '@/components/layout/Navbar';
import {defaultLocale, isLocale, locales} from '@/i18n/locales';

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{locale: string}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: LocaleLayoutProps): Promise<Metadata> {
  const {locale: requestedLocale} = await params;
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const t = await getTranslations({locale, namespace: 'Meta'});

  return {
    title: {
      default: t('homeTitle'),
      template: `%s | ${t('siteName')}`
    },
    description: t('homeDescription')
  };
}

export default async function LocaleLayout({
  children,
  params
}: LocaleLayoutProps) {
  const {locale} = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations('Common');
  const contactEmail = process.env.CONTACT_EMAIL || 'habibessefi1999@gmail.com';

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{document.documentElement.lang='${locale}';document.documentElement.dir='${locale === 'ar' ? 'rtl' : 'ltr'}';document.documentElement.classList.add('js');var s=localStorage.getItem('jobaura-theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})();`
        }}
      />
      <NextIntlClientProvider locale={locale} messages={messages}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary-700 focus:px-4 focus:py-2 focus:text-white"
        >
          {t('skipToContent')}
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer
          phone={process.env.CONTACT_PHONE}
          email={contactEmail}
          website={process.env.CONTACT_WEBSITE}
          facebook={process.env.CONTACT_FACEBOOK}
        />
        <FloatingContact
          whatsappNumber={process.env.WHATSAPP_NUMBER}
          phone={process.env.CONTACT_PHONE}
          email={contactEmail}
          website={process.env.CONTACT_WEBSITE}
        />
        <BackToTop />
      </NextIntlClientProvider>
    </>
  );
}
