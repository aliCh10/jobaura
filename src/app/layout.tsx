import './globals.css';
import {Cairo, Inter} from 'next/font/google';
import {getLocale} from 'next-intl/server';
import type {ReactNode} from 'react';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap'
});

export default async function RootLayout({children}: {children: ReactNode}) {
  const locale = await getLocale();
  const fontClass = locale === 'ar' ? 'font-arabic' : 'font-sans';

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body className={`${inter.variable} ${cairo.variable} min-h-screen ${fontClass}`}>
        {children}
      </body>
    </html>
  );
}
