import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {Destinations} from '@/components/layout/Destinations';
import {Hero} from '@/components/layout/Hero';
import {StatsGrid} from '@/components/layout/StatsGrid';
import {isLocale, locales} from '@/i18n/locales';

type HomePageProps = {
  params: Promise<{locale: string}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export default async function HomePage({params}: HomePageProps) {
  const {locale} = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <StatsGrid />
      <Destinations />
    </>
  );
}
