'use client';

import {zodResolver} from '@hookform/resolvers/zod';
import {useLocale, useTranslations} from 'next-intl';
import {useEffect, useMemo, useRef, useState} from 'react';
import {useForm} from 'react-hook-form';
import {z} from 'zod';
import {Link} from '@/i18n/navigation';
import {Button, buttonStyles} from '@/components/ui/Button';
import {siteConfig, whatsappHref} from '@/config/site';
import destinations from '@/data/destinations.json';
import type {Locale} from '@/i18n/locales';

const MAX_CV_BYTES = 5 * 1024 * 1024;
const ALLOWED_FILE_EXTENSIONS = ['pdf', 'doc', 'docx'];
const ENDPOINT = process.env.NEXT_PUBLIC_APPLY_ENDPOINT || '/api/apply.php';

type ApiResponse = {ok: true} | {ok: false; error: string};

type Translate = (key: string) => string;

function hasSingleFile(value: unknown): value is FileList {
  return (
    typeof FileList !== 'undefined' &&
    value instanceof FileList &&
    value.length === 1
  );
}

function fileExtension(name: string): string {
  const parts = name.split('.');

  return parts.length > 1 ? (parts.pop() ?? '').toLowerCase() : '';
}

function createSchema(t: Translate) {
  return z.object({
    fullName: z
      .string()
      .trim()
      .min(2, t('errors.fullName'))
      .max(120, t('errors.maxLength')),
    email: z.string().trim().email(t('errors.email')).max(254, t('errors.maxLength')),
    phone: z.string().trim().min(5, t('errors.phone')).max(32, t('errors.maxLength')),
    country: z.string().trim().min(2, t('errors.country')).max(100, t('errors.maxLength')),
    target: z.string().trim().min(1, t('errors.target')).max(100, t('errors.maxLength')),
    message: z.string().max(5000, t('errors.maxLength')),
    consent: z.boolean().refine((value) => value, t('errors.consent')),
    website: z.string().max(0, t('errors.validation')),
    cv: z
      .custom<FileList>((value) => hasSingleFile(value), {
        message: t('errors.fileRequired')
      })
      .refine((value) => value[0].size <= MAX_CV_BYTES, {
        message: t('errors.fileTooLarge')
      })
      .refine((value) => ALLOWED_FILE_EXTENSIONS.includes(fileExtension(value[0].name)), {
        message: t('errors.fileType')
      })
  });
}

type ApplyFormValues = z.infer<ReturnType<typeof createSchema>>;

const emptyValues: ApplyFormValues = {
  fullName: '',
  email: '',
  phone: '',
  country: '',
  target: '',
  message: '',
  consent: false,
  website: '',
  cv: undefined as unknown as FileList
};

function isApiResponse(value: unknown): value is ApiResponse {
  if (typeof value !== 'object' || value === null || !('ok' in value)) {
    return false;
  }

  const response = value as {ok?: unknown; error?: unknown};

  if (response.ok === true) {
    return true;
  }

  return response.ok === false && typeof response.error === 'string';
}

export function ApplyForm() {
  const locale = useLocale();
  const t = useTranslations('Apply.form');
  const tApply = useTranslations('Apply');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorCode, setErrorCode] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const schema = useMemo(() => createSchema(t), [t]);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: {errors, isSubmitting}
  } = useForm<ApplyFormValues>({
    resolver: zodResolver(schema),
    defaultValues: emptyValues
  });

  const cvRegister = register('cv');
  const selectedFile = watch('cv');
  const file = hasSingleFile(selectedFile) ? selectedFile[0] : null;

  useEffect(() => {
    if (status === 'success' || status === 'error') {
      resultRef.current?.focus();
    }
  }, [status, errorCode]);

  const removeFile = () => {
    setValue('cv', undefined as unknown as FileList, {shouldValidate: false});

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const onSubmit = async (values: ApplyFormValues) => {
    setStatus('idle');
    setErrorCode('');

    if (process.env.NODE_ENV === 'development' && ENDPOINT.startsWith('/')) {
      setErrorCode('devUnavailable');
      setStatus('error');

      return;
    }

    const formData = new FormData();

    formData.append('fullName', values.fullName);
    formData.append('email', values.email);
    formData.append('phone', values.phone);
    formData.append('country', values.country);
    formData.append('target', values.target);
    formData.append('message', values.message);
    formData.append('consent', values.consent ? '1' : '0');
    formData.append('website', values.website);
    formData.append('locale', locale);
    formData.append('cv', values.cv[0], values.cv[0].name);

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {Accept: 'application/json'}
      });
      let data: unknown = null;

      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || !isApiResponse(data) || data.ok !== true) {
        setErrorCode(isApiResponse(data) && data.ok === false ? data.error : 'serverError');
        setStatus('error');

        return;
      }

      reset(emptyValues);

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      setStatus('success');
    } catch {
      setErrorCode('serverError');
      setStatus('error');
    }
  };

  const errorMessage = (() => {
    if (errorCode === 'file_too_large') {
      return t('errors.fileTooLarge');
    }

    if (errorCode === 'file_missing') {
      return t('errors.fileRequired');
    }

    if (errorCode === 'file_type') {
      return t('errors.fileType');
    }

    if (errorCode === 'mail_failed') {
      return t('errors.mailFailed');
    }

    if (errorCode === 'rate_limited') {
      return t('errors.rateLimited');
    }

    if (errorCode === 'validation' || errorCode === 'invalid_origin') {
      return t('errors.validation');
    }

    if (errorCode === 'devUnavailable') {
      return t('errors.devUnavailable');
    }

    return t('errors.serverError');
  })();

  const fieldClass =
    'mt-2 w-full rounded-2xl border border-line bg-canvas px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-subtle focus:border-primary-400 focus:ring-2 focus:ring-primary-200 dark:focus:ring-white/10';
  const labelClass = 'block text-sm font-medium text-ink';
  const errorClass = 'mt-2 text-xs text-red-600 dark:text-red-300';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      aria-busy={isSubmitting}
      className="rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="apply-fullName">
            {t('fullNameLabel')}
          </label>
          <input
            id="apply-fullName"
            type="text"
            autoComplete="name"
            placeholder={t('fullNamePlaceholder')}
            aria-invalid={Boolean(errors.fullName)}
            className={fieldClass}
            {...register('fullName')}
          />
          {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
        </div>

        <div>
          <label className={labelClass} htmlFor="apply-email">
            {t('emailLabel')}
          </label>
          <input
            id="apply-email"
            type="email"
            autoComplete="email"
            placeholder={t('emailPlaceholder')}
            aria-invalid={Boolean(errors.email)}
            className={fieldClass}
            {...register('email')}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>

        <div>
          <label className={labelClass} htmlFor="apply-phone">
            {t('phoneLabel')}
          </label>
          <input
            id="apply-phone"
            type="tel"
            autoComplete="tel"
            placeholder={t('phonePlaceholder')}
            aria-invalid={Boolean(errors.phone)}
            className={fieldClass}
            {...register('phone')}
          />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>

        <div>
          <label className={labelClass} htmlFor="apply-country">
            {t('countryLabel')}
          </label>
          <input
            id="apply-country"
            type="text"
            autoComplete="country-name"
            placeholder={t('countryPlaceholder')}
            aria-invalid={Boolean(errors.country)}
            className={fieldClass}
            {...register('country')}
          />
          {errors.country && <p className={errorClass}>{errors.country.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="apply-target">
            {t('targetLabel')}
          </label>
          <select
            id="apply-target"
            defaultValue=""
            aria-invalid={Boolean(errors.target)}
            className={fieldClass}
            {...register('target')}
          >
            <option value="">{t('targetPlaceholder')}</option>
            {destinations.map((destination) => (
              <option key={destination.slug} value={destination.slug}>
                {destination.name[locale as Locale]}
              </option>
            ))}
            <option value="other">{t('targetOther')}</option>
          </select>
          {errors.target && <p className={errorClass}>{errors.target.message}</p>}
        </div>
      </div>

      <div className="mt-5">
        <label className={labelClass} htmlFor="apply-message">
          {t('messageLabel')}
        </label>
        <textarea
          id="apply-message"
          rows={5}
          placeholder={t('messagePlaceholder')}
          aria-invalid={Boolean(errors.message)}
          className={fieldClass}
          {...register('message')}
        />
        {errors.message && <p className={errorClass}>{errors.message.message}</p>}
      </div>

      <div className="mt-5">
        <label className={labelClass} htmlFor="apply-cv">
          {t('cvLabel')}
        </label>
        <input
          id="apply-cv"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="sr-only"
          aria-invalid={Boolean(errors.cv)}
          {...cvRegister}
          ref={(element) => {
            cvRegister.ref(element);
            fileInputRef.current = element;
          }}
        />
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={buttonStyles({variant: 'outline'})}
          >
            {t('cvButton')}
          </button>
          {file && (
            <div className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
              <span>
                {file.name} · {(file.size / (1024 * 1024)).toFixed(2)} Mo
              </span>
              <button
                type="button"
                onClick={removeFile}
                className="font-semibold text-primary-700 underline dark:text-gold-300"
              >
                {t('cvRemove')}
              </button>
            </div>
          )}
        </div>
        <p className="mt-2 text-xs text-ink-muted">{t('cvHint')}</p>
        {errors.cv && <p className={errorClass}>{errors.cv.message}</p>}
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm leading-6 text-ink-muted" htmlFor="apply-consent">
          <input
            id="apply-consent"
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-line"
            aria-invalid={Boolean(errors.consent)}
            {...register('consent')}
          />
          <span>
            {t.rich('consentLabel', {
              link: (chunks) => (
                <Link href="/privacy" className="font-semibold text-primary-700 underline dark:text-gold-300">
                  {chunks}
                </Link>
              )
            })}
          </span>
        </label>
        {errors.consent && <p className={errorClass}>{errors.consent.message}</p>}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="apply-website">Website</label>
        <input id="apply-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="mt-7">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? t('submitting') : t('submit')}
        </Button>
      </div>

      {status !== 'idle' && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role={status === 'success' ? 'status' : 'alert'}
          aria-live="polite"
          className="mt-6 rounded-2xl border border-line bg-canvas p-4 text-sm leading-6 text-ink outline-none"
        >
          {status === 'success' ? t('success') : errorMessage}
        </div>
      )}

      {status === 'error' && (
        <div className="mt-6 rounded-2xl border border-line bg-canvas p-4">
          <p className="text-sm font-semibold text-ink">{t('fallbackTitle')}</p>
          <p className="mt-1 text-sm leading-6 text-ink-muted">{t('fallbackDescription')}</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref(tApply('whatsappMessage'))}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({size: 'md'})}
            >
              {tApply('whatsappCta')}
            </a>
            <a
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(tApply('emailSubject'))}`}
              className={buttonStyles({variant: 'outline', size: 'md'})}
            >
              {tApply('emailCta')}
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
