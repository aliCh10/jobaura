'use client';

import {useTranslations} from 'next-intl';
import {useEffect, useState} from 'react';
import {ButtonLink} from '@/components/ui/Button';
import {Container} from '@/components/ui/Container';
import {ThemeToggle} from '@/components/ui/ThemeToggle';
import {Link, usePathname} from '@/i18n/navigation';
import {Brand} from './Brand';
import {LocaleSwitcher} from './LocaleSwitcher';

function MenuIcon({open}: {open: boolean}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className="h-6 w-6 transition-transform duration-300 group-hover:rotate-90 motion-reduce:transform-none"
    >
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

export function Navbar() {
  const t = useTranslations('Navigation');
  const localeT = useTranslations('LocaleSwitcher');
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const items = [
    {href: '/', label: t('home')},
    {href: '/jobs', label: t('jobs')},
    {href: '/#destinations', label: t('categories')},
    {href: '/stories', label: t('stories')},
    {href: '/about', label: t('about')},
    {href: '/contact', label: t('contact')}
  ];

  const isActive = (href: string) => {
    if (href.startsWith('/#')) {
      return false;
    }

    if (href === '/') {
      return pathname === '/';
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-gradient-to-r from-[#0E073E] via-[#160C5C] to-[#0E073E] text-white shadow-[0_12px_36px_-28px_rgba(0,0,0,0.9)] backdrop-blur supports-[backdrop-filter]:bg-[#0E073E]/80">
      <Container inset className="flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Jobaura International"
          className="group inline-flex shrink-0 items-center rounded-2xl transition-transform duration-300 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-gold-300 motion-reduce:transform-none"
        >
          <Brand inverse />
        </Link>

        <nav aria-label="Jobaura International" className="hidden items-center gap-1 lg:flex">
          {items.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                data-active={active}
                className="nav-link"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <LocaleSwitcher />
          </div>
          <ThemeToggle />
          <ButtonLink href="/apply" size="sm" className="hidden sm:inline-flex">
            {t('apply')}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
            className="group grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-white/40 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary-300 dark:border-gold-500/50 dark:text-gold-300 dark:hover:border-gold-400 dark:hover:bg-gold-500/10 dark:focus-visible:ring-gold-400 lg:hidden"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Jobaura International"
          className="border-t border-white/10 bg-[#0E073E] motion-safe:animate-slide-down lg:hidden"
        >
          <Container inset className="flex flex-col gap-2 py-5">
            {items.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  data-active={active}
                  onClick={() => setMenuOpen(false)}
                  className="nav-link-mobile"
                >
                  {item.label}
                </Link>
              );
            })}
            <ButtonLink href="/apply" size="md" className="mt-2 sm:hidden">
              {t('apply')}
            </ButtonLink>
            <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 px-4 py-2 sm:hidden">
              <span className="text-sm font-medium text-white/70">{localeT('label')}</span>
              <LocaleSwitcher />
            </div>
            <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 px-5 py-2">
              <span className="text-sm font-medium text-white/70">{t('theme')}</span>
              <ThemeToggle />
            </div>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
