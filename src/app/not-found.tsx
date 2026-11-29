import Link from 'next/link';
import messages from '@/messages/fr.json';
import {Container} from '@/components/ui/Container';

const labels = messages.Errors;

export default function NotFound() {
  return (
    <main className="border-b border-line bg-canvas py-20 sm:py-28">
      <Container className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-600">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {labels.notFoundTitle}
        </h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-ink-muted">
          {labels.notFoundDescription}
        </p>
        <Link
          href="/fr/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 font-semibold text-white shadow-soft transition hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:bg-gold-500 dark:text-primary-900 dark:hover:bg-gold-400"
        >
          {labels.backHome}
        </Link>
      </Container>
    </main>
  );
}
