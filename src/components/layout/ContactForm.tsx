'use client';

import {useTranslations} from 'next-intl';
import type {FormEvent} from 'react';
import {useState} from 'react';
import {Button} from '@/components/ui/Button';

type ContactFormProps = {
  to?: string;
};

const fieldClass =
  'w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-muted/70 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 dark:focus:border-gold-400 dark:focus:ring-gold-500/30';
const labelClass = 'block text-sm font-semibold text-ink';

export function ContactForm({to}: ContactFormProps) {
  const t = useTranslations('Contact');
  const [opened, setOpened] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!to) {
      return;
    }

    const data = new FormData(event.currentTarget);
    const clean = (value: FormDataEntryValue | null) =>
      String(value ?? '')
        .replace(/[\r\n]+/g, ' ')
        .trim();

    const name = clean(data.get('name'));
    const from = clean(data.get('email'));
    const subject = clean(data.get('subject'));
    const message = String(data.get('message') ?? '').trim();
    const body = [
      t('bodyName', {name}),
      t('bodyEmail', {email: from}),
      '',
      message
    ].join('\n');
    const recipient = to.replace(/[\r\n]/g, '');

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            {t('nameLabel')}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            placeholder={t('namePlaceholder')}
            className={`mt-2 ${fieldClass}`}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            {t('emailLabel')}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t('emailPlaceholder')}
            className={`mt-2 ${fieldClass}`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          {t('subjectLabel')}
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          minLength={3}
          placeholder={t('subjectPlaceholder')}
          className={`mt-2 ${fieldClass}`}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          {t('messageLabel')}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          rows={6}
          placeholder={t('messagePlaceholder')}
          className={`mt-2 resize-y ${fieldClass}`}
        />
      </div>

      {to ? null : (
        <p role="alert" className="text-sm text-red-600 dark:text-red-300">
          {t('missingEmail')}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={!to}>
          {t('submit')}
        </Button>
        <p className="max-w-sm text-xs leading-5 text-ink-muted">{t('helper')}</p>
      </div>

      {opened ? (
        <p
          role="status"
          className="rounded-xl border border-primary-200 bg-primary-50 px-4 py-3 text-sm text-primary-800 dark:border-gold-500/40 dark:bg-gold-500/10 dark:text-gold-200"
        >
          {t('opened')}
        </p>
      ) : null}
    </form>
  );
}
