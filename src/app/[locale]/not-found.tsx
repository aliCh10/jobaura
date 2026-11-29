import {getTranslations} from 'next-intl/server';
import {ButtonLink} from '@/components/ui/Button';
import {Container} from '@/components/ui/Container';

export default async function NotFound() {
  const t = await getTranslations('Errors');

  return (
    <section className="border-b border-line bg-canvas py-20 sm:py-28">
      <Container className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-600">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {t('notFoundTitle')}
        </h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-ink-muted">
          {t('notFoundDescription')}
        </p>
        <ButtonLink href="/" size="lg" className="mt-8">
          {t('backHome')}
        </ButtonLink>
      </Container>
    </section>
  );
}
