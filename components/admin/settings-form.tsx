'use client';

import { useState } from 'react';
import { saveSettings } from '@/app/admin/actions';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-border bg-bg-secondary text-text-primary text-sm focus:outline-none focus:border-accent/50 transition-colors';
const labelClass = 'block text-sm font-display text-text-secondary mb-1';

interface SettingsData {
  availability_status: string;
  availability_label_pt: string;
  availability_label_en: string;
  response_time: string;
  now_content_pt: string;
  now_content_en: string;
}

export function SettingsForm({ settings }: { settings: SettingsData }) {
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    await saveSettings(formData);

    setSaving(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
      {/* Availability */}
      <fieldset className="space-y-4">
        <legend className="text-xs font-display uppercase tracking-widest text-text-muted mb-2">
          Disponibilidade
        </legend>

        <div>
          <label className={labelClass}>Status</label>
          <select
            name="availability_status"
            defaultValue={settings.availability_status}
            className={inputClass}
          >
            <option value="available">Disponível</option>
            <option value="busy">Ocupado</option>
            <option value="consulting">Consultoria</option>
          </select>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClass}>Label (PT)</label>
            <input
              name="availability_label_pt"
              defaultValue={settings.availability_label_pt}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Label (EN)</label>
            <input
              name="availability_label_en"
              defaultValue={settings.availability_label_en}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Tempo de resposta</label>
          <input
            name="response_time"
            defaultValue={settings.response_time}
            placeholder="< 24h"
            className={inputClass}
          />
        </div>
      </fieldset>

      {/* Now page content */}
      <fieldset className="space-y-4">
        <legend className="text-xs font-display uppercase tracking-widest text-text-muted mb-2">
          Página /now
        </legend>

        <div>
          <label className={labelClass}>Conteúdo (PT) — aceita HTML</label>
          <textarea
            name="now_content_pt"
            defaultValue={settings.now_content_pt}
            rows={6}
            className={inputClass + ' resize-y font-code text-xs'}
          />
        </div>
        <div>
          <label className={labelClass}>Conteúdo (EN) — aceita HTML</label>
          <textarea
            name="now_content_en"
            defaultValue={settings.now_content_en}
            rows={6}
            className={inputClass + ' resize-y font-code text-xs'}
          />
        </div>
      </fieldset>

      {/* Submit */}
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-accent text-bg-primary font-medium text-sm rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {saving ? 'Salvando...' : 'Salvar configurações'}
        </button>
        {success && (
          <span className="text-sm text-emerald-400">Salvo!</span>
        )}
      </div>
    </form>
  );
}
