'use client';

import { useTranslations } from 'next-intl';
import { useFormState, useFormStatus } from 'react-dom';
import { submitContactForm } from '@/app/[locale]/contact/actions';

function SubmitButton() {
  const t = useTranslations('contact');
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full px-6 py-3 bg-accent text-bg-primary font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? t('sending') : t('send')}
    </button>
  );
}

export function ContactForm() {
  const t = useTranslations('contact');
  const [state, formAction] = useFormState(submitContactForm, {
    success: false,
    error: null,
  });

  return (
    <form action={formAction} className="space-y-4">
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-display text-text-secondary mb-1.5"
        >
          {t('name')}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full px-4 py-2.5 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent/50 transition-colors"
          placeholder={t('name')}
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-display text-text-secondary mb-1.5"
        >
          {t('email')}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full px-4 py-2.5 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent/50 transition-colors"
          placeholder={t('email')}
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-display text-text-secondary mb-1.5"
        >
          {t('message')}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-2.5 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-accent/50 transition-colors resize-none"
          placeholder={t('message')}
        />
      </div>

      {/* Submit */}
      <SubmitButton />

      {/* Feedback */}
      {state.success && (
        <p className="text-sm text-emerald-400 text-center">{t('success')}</p>
      )}
      {state.error && (
        <p className="text-sm text-red-400 text-center">{t('error')}</p>
      )}
    </form>
  );
}
