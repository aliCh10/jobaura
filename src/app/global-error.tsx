'use client';

import messages from '@/messages/fr.json';

const labels = messages.Errors;

type GlobalErrorProps = {
  error: Error & {digest?: string};
  reset: () => void;
};

export default function GlobalError({reset}: GlobalErrorProps) {
  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: '#0e073e',
          color: '#f8f7fc',
          fontFamily: 'system-ui, sans-serif',
          textAlign: 'center',
          padding: '2rem'
        }}
      >
        <main style={{maxWidth: '32rem'}}>
          <h1 style={{fontSize: '2rem', margin: '0 0 1rem'}}>
            {labels.errorTitle}
          </h1>
          <p style={{lineHeight: 1.6, color: '#c9c3e6'}}>
            {labels.errorDescription}
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: '2rem',
              borderRadius: '999px',
              border: 0,
              background: '#e6c65f',
              color: '#0b0632',
              padding: '0.75rem 1.5rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {labels.retry}
          </button>
        </main>
      </body>
    </html>
  );
}
