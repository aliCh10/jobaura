import Link from 'next/link';

export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/fr/" />
      <main className="grid min-h-screen place-items-center bg-canvas px-4 text-center text-ink">
        <p className="text-sm">
          Redirection vers{' '}
          <Link className="font-semibold text-primary-700 underline" href="/fr/">
            /fr/
          </Link>
          .
        </p>
      </main>
    </>
  );
}
