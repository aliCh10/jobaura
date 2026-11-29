import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {ContactForm} from '@/components/layout/ContactForm';
import {Container} from '@/components/ui/Container';
import {Reveal} from '@/components/ui/Reveal';
import {defaultLocale, isLocale, locales} from '@/i18n/locales';

type ContactPageProps = {
  params: Promise<{locale: string}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: ContactPageProps): Promise<Metadata> {
  const {locale: requestedLocale} = await params;
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const t = await getTranslations({locale, namespace: 'Contact'});

  return {
    title: t('metaTitle'),
    description: t('metaDescription')
  };
}

export default async function ContactPage({params}: ContactPageProps) {
  const {locale} = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations('Contact');
  const email = process.env.CONTACT_EMAIL;

  return (
    <section className="border-b border-line bg-canvas py-20 sm:py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="inline-flex rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-700 dark:border-white/20 dark:bg-white/10 dark:text-primary-100">
            {t('eyebrow')}
          </p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t('title')}
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-muted">{t('description')}</p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8">
            <ContactForm to={email} />
          </Reveal>

          <Reveal delay={100}>
            <aside className="h-full rounded-3xl border border-line bg-surface/60 p-6 sm:p-8">
              <h2 className="text-lg font-bold text-ink">{t('directTitle')}</h2>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                {t('directDescription')}
              </p>
              {email ? (
                <a
                  href={`mailto:${email.replace(/[\r\n]/g, '')}`}
                  className="mt-4 inline-flex max-w-full break-all rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:bg-gold-500 dark:text-primary-900 dark:hover:bg-gold-400 dark:focus-visible:ring-gold-400"
                >
                  {email}
                </a>
              ) : null}

              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-ink">
                {t('stepsTitle')}
              </h3>
              <ol className="mt-4 space-y-4">
                {[t('step1'), t('step2'), t('step3')].map((step, index) => (
                  <li key={step} className="flex gap-3 text-sm leading-6 text-ink-muted">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-100 text-xs font-bold text-primary-700 dark:bg-gold-500/15 dark:text-gold-300">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
