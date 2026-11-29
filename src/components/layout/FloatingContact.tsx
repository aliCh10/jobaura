import {useTranslations} from 'next-intl';
import type {ReactNode} from 'react';

type FloatingContactProps = {
  whatsappNumber?: string;
  phone?: string;
  email?: string;
  website?: string;
};

type ContactItem = {
  href: string;
  label: string;
  icon: ReactNode;
  external?: boolean;
};

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l4.9-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Z" />
      <path d="M9 8.4c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .6.5l.7 1.6c.1.3 0 .5-.1.7l-.4.5c.2.4.5.8.9 1.2.4.4.8.7 1.2.9l.5-.4c.2-.2.4-.2.7-.1l1.6.7c.5.2.5.4.5.6v.5c0 .3-.2.5-.4.6-.5.2-1 .3-1.6.2A8.4 8.4 0 0 1 9 8.4Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M6.6 3h3l1.5 4-2 1.4a12 12 0 0 0 6.5 6.5l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3Z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.4 4 5.5 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.5-4-9s1.4-6.6 4-9Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function FloatingContact({
  whatsappNumber,
  phone,
  email,
  website
}: FloatingContactProps) {
  const t = useTranslations('ContactLinks');
  const websiteHref = website
    ? website.startsWith('http')
      ? website
      : `https://${website}`
    : undefined;
  const items: ContactItem[] = [];

  if (whatsappNumber) {
    items.push({
      href: `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`,
      label: t('whatsapp'),
      icon: <WhatsAppIcon />,
      external: true
    });
  }

  if (phone) {
    items.push({
      href: `tel:${phone.replace(/[^\d+]/g, '')}`,
      label: t('phone'),
      icon: <PhoneIcon />
    });
  }

  if (websiteHref) {
    items.push({
      href: websiteHref,
      label: t('website'),
      icon: <GlobeIcon />,
      external: true
    });
  }

  if (email) {
    items.push({
      href: `mailto:${email}`,
      label: t('email'),
      icon: <EmailIcon />
    });
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-5 end-4 z-50 flex flex-col gap-2">
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          aria-label={item.label}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noopener noreferrer' : undefined}
          className="grid h-12 w-12 place-items-center rounded-full border border-white/40 bg-primary-600 text-white shadow-lg transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-glow focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:border-gold-500/60 dark:bg-gold-500 dark:text-primary-900 dark:hover:bg-gold-400 dark:focus-visible:ring-gold-400"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
