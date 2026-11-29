'use client';

import {useTranslations} from 'next-intl';
import {Button} from '@/components/ui/Button';
import {Container} from '@/components/ui/Container';

type ErrorProps = {
  error: Error & {digest?: string};
  reset: () => void;
};

export default function Error({reset}: ErrorProps) {
  const t = useTranslations('Errors');

  return (
    <section className="border-b border-line bg-canvas py-20 sm:py-28">
      <Container className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-600">!</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {t('errorTitle')}
        </h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-ink-muted">
          {t('errorDescription')}
        </p>
        <Button onClick={reset} size="lg" className="mt-8">
          {t('retry')}
        </Button>
      </Container>
    </section>
  );
}
