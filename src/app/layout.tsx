import './globals.css';
import {Cairo, Inter} from 'next/font/google';
import type {ReactNode} from 'react';
import {defaultLocale} from '@/i18n/locales';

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

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang={defaultLocale} dir="ltr" suppressHydrationWarning>
      <body className={`${inter.variable} ${cairo.variable} min-h-screen font-sans`}>
        {children}
      </body>
    </html>
  );
}
