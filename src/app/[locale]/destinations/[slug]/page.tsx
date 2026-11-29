import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {buttonStyles, ButtonLink} from '@/components/ui/Button';
import {Container} from '@/components/ui/Container';
import {DestinationImage} from '@/components/ui/DestinationImage';
import {Reveal} from '@/components/ui/Reveal';
import {
  destinations,
  getDestination,
  getFlagEmoji,
  localize
} from '@/data/destinations';
import {jobs} from '@/data/jobs';
import {isLocale, locales} from '@/i18n/locales';
import {Link} from '@/i18n/navigation';
import {hasDestinationImage} from '@/lib/destination-images';

type DestinationPageProps = {
  params: Promise<{locale: string; slug: string}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    destinations.map((destination) => ({locale, slug: destination.slug}))
  );
}

export async function generateMetadata({
  params
}: DestinationPageProps): Promise<Metadata> {
  const {locale, slug} = await params;
  const destination = getDestination(slug);

  if (!isLocale(locale) || !destination) {
    return {};
  }

  return {
    title: localize(destination.name, locale),
    description: localize(destination.summary, locale)
  };
}

export default async function DestinationPage({params}: DestinationPageProps) {
  const {locale, slug} = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const destination = getDestination(slug);

  if (!destination) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations('Destinations');
  const name = localize(destination.name, locale);
  const whatsappMessage = t('whatsappMessage', {
    country: name,
    iso: destination.iso
  });
  const emailSubject = t('emailSubject', {country: name, iso: destination.iso});
  const emailBody = t('emailBody', {country: name, iso: destination.iso});
  const whatsappNumber = process.env.WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '';
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const emailHref = `mailto:${process.env.CONTACT_EMAIL ?? ''}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
  const opportunityCount = jobs.filter((job) => job.country === destination.slug).length;

  return (
    <>
      <section className="group relative overflow-hidden bg-slate-900">
        <div className="relative h-72 sm:h-96">
          <DestinationImage
            slug={destination.slug}
            iso={destination.iso}
            name={name}
            alt={localize(destination.imageAlt, locale)}
            available={hasDestinationImage(destination.slug)}
            eager
            sizes="100vw"
            className="transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/25 to-transparent" />
          <Container className="relative flex h-full flex-col justify-end pb-10">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-200">
                <span aria-hidden="true">{getFlagEmoji(destination.iso)}</span>{' '}
                {destination.iso}
              </p>
              <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{name}</h1>
            </Reveal>
          </Container>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-20">
        <Container>
          <Reveal>
            <Link
              href="/#destinations"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800 dark:text-primary-200 dark:hover:text-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1"
              >
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              {t('back')}
            </Link>
          </Reveal>

          <Reveal className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]" delay={80}>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {t('detailsTitle')}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-ink-muted">
                {localize(destination.summary, locale)}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/jobs" size="lg">
                  {t('seeJobs')}
                </ButtonLink>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({size: 'lg'})}
                >
                  {t('whatsappCta')}
                </a>
                <a href={emailHref} className={buttonStyles({variant: 'outline', size: 'lg'})}>
                  {t('emailCta')}
                </a>
              </div>
            </div>

            <aside className="rounded-3xl border border-line bg-surfaceAlt p-6 transition-shadow hover:shadow-glow sm:p-8">
              <h2 className="text-lg font-semibold text-ink">{t('factsTitle')}</h2>
              <dl className="mt-5 space-y-5">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    {t('isoCode')}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    <span aria-hidden="true">{getFlagEmoji(destination.iso)}</span>{' '}
                    {destination.iso}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    {t('sectors')}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    <ul className="space-y-1">
                      {destination.sectors.map((sector, index) => (
                        <li key={index}>{localize(sector, locale)}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    {t('requirementsTitle')}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    <ul className="space-y-1">
                      {destination.requirements.map((requirement, index) => (
                        <li key={index}>{localize(requirement, locale)}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    {t('opportunities')}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {t('jobs', {count: opportunityCount})}
                  </dd>
                </div>
              </dl>
            </aside>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
