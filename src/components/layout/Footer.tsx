import {useTranslations} from 'next-intl';
import {ButtonLink} from '@/components/ui/Button';
import {Link} from '@/i18n/navigation';
import {Brand} from './Brand';

type FooterProps = {
  phone?: string;
  email?: string;
  website?: string;
  facebook?: string;
};

type IconProps = {className?: string};

function FacebookIcon({className = 'h-4 w-4'}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H17V3.6c-.3 0-1.3-.1-2.45-.1-2.45 0-4.15 1.5-4.15 4.25v2.15H7.7V13h2.7v8h3.1Z" />
    </svg>
  );
}

function PhoneIcon({className = 'h-4 w-4'}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4 6.2 2 2 0 0 1 6 4Z" />
    </svg>
  );
}

function MailIcon({className = 'h-4 w-4'}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </svg>
  );
}

function GlobeIcon({className = 'h-4 w-4'}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.4 4 5.5 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.5-4-9s1.4-6.6 4-9Z" />
    </svg>
  );
}

function toHttpUrl(value?: string): string | undefined {
  if (!value) {
    return undefined;
  }

  try {
    const url = new URL(value.startsWith('http') ? value : `https://${value}`);

    return url.protocol === 'http:' || url.protocol === 'https:'
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

export function Footer({phone, email, website, facebook}: FooterProps) {
  const t = useTranslations('Footer');
  const nav = useTranslations('Navigation');
  const contact = useTranslations('ContactLinks');
  const year = new Date().getFullYear();
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : undefined;
  const emailHref = email
    ? `mailto:${email.replace(/[\r\n]/g, '')}`
    : undefined;
  const websiteHref = toHttpUrl(website);
  const facebookHref = toHttpUrl(facebook);
  const websiteLabel = website?.replace(/^https?:\/\//, '').replace(/\/$/, '');

  const links = [
    {href: '/jobs', label: nav('jobs')},
    {href: '/stories', label: nav('stories')},
    {href: '/about', label: nav('about')},
    {href: '/apply', label: nav('apply')}
  ];

  const contactLinkClass =
    'inline-flex items-center gap-2.5 transition-colors hover:text-gold-300 focus-visible:text-gold-300';
  const contactIconClass = 'h-4 w-4 shrink-0 text-white/55';

  return (
    <footer className="border-t border-white/10 bg-[#0E073E] text-white dark:bg-primary-800">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" aria-label="Jobaura International" className="group inline-block">
            <Brand inverse />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
            {t('tagline')}
          </p>
          <ButtonLink href="/contact" size="md" className="mt-6">
            <MailIcon className="h-4 w-4" />
            {t('contactButton')}
          </ButtonLink>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">{t('explore')}</h2>
          <ul className="mt-4 space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition-[color,transform] hover:translate-x-1 hover:text-gold-300 rtl:hover:-translate-x-1"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">{t('contact')}</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            {facebookHref ? (
              <li>
                <a
                  href={facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLinkClass}
                >
                  <FacebookIcon className={contactIconClass} />
                  <span>
                    <span className="sr-only">{contact('facebook')} : </span>
                    Jobaura International
                  </span>
                </a>
              </li>
            ) : null}
            {phoneHref ? (
              <li>
                <a href={phoneHref} className={contactLinkClass}>
                  <PhoneIcon className={contactIconClass} />
                  <span>
                    <span className="sr-only">{contact('phone')} : </span>
                    {phone}
                  </span>
                </a>
              </li>
            ) : null}
            {websiteHref ? (
              <li>
                <a
                  href={websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLinkClass}
                >
                  <GlobeIcon className={contactIconClass} />
                  <span>
                    <span className="sr-only">{contact('website')} : </span>
                    {websiteLabel}
                  </span>
                </a>
              </li>
            ) : null}
            {emailHref ? (
              <li>
                <a href={emailHref} className={contactLinkClass}>
                  <MailIcon className={contactIconClass} />
                  <span>
                    <span className="sr-only">{contact('email')} : </span>
                    {email}
                  </span>
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 text-xs text-white/60 sm:px-6 lg:px-8">
          {t('rights', {year})}
        </div>
      </div>
    </footer>
  );
}
