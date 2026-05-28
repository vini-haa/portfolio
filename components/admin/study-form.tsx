'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { saveStudy } from '@/app/admin/actions';
import type { Study } from '@/lib/supabase/helpers';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-border bg-bg-secondary text-text-primary text-sm focus:outline-none focus:border-accent/50 transition-colors';
const labelClass = 'block text-sm font-display text-text-secondary mb-1';

export function StudyForm({ study }: { study?: Study }) {
  const router = useRouter();
  const [slug, setSlug] = useState(study?.slug ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!study) {
      setSlug(slugify(e.target.value));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const result = await saveStudy(formData);
    setSaving(false);

    if (result?.error) {
      setError(result.error);
    } else {
      router.push('/admin/studies');
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {study && <input type="hidden" name="id" value={study.id} />}

      <div>
        <label className={labelClass}>Slug</label>
        <input
          name="slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          required
          className={inputClass}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Título (PT)</label>
          <input
            name="title_pt"
            defaultValue={study?.title_pt ?? ''}
            required
            onChange={handleTitleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Título (EN)</label>
          <input
            name="title_en"
            defaultValue={study?.title_en ?? ''}
            required
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Conteúdo HTML (PT)</label>
          <textarea
            name="body_pt"
            defaultValue={study?.body_pt ?? ''}
            rows={10}
            className={inputClass + ' resize-y font-code text-xs'}
          />
        </div>
        <div>
          <label className={labelClass}>Conteúdo HTML (EN)</label>
          <textarea
            name="body_en"
            defaultValue={study?.body_en ?? ''}
            rows={10}
            className={inputClass + ' resize-y font-code text-xs'}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Tags (separadas por vírgula)</label>
        <input
          name="tags"
          defaultValue={study?.tags?.join(', ') ?? ''}
          placeholder="python, machine-learning, statistics"
          className={inputClass}
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
        <input
          name="published"
          type="checkbox"
          defaultChecked={study?.published ?? true}
          className="accent-accent"
        />
        Publicado
      </label>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-accent text-bg-primary font-medium text-sm rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {saving ? 'Salvando...' : study ? 'Atualizar' : 'Criar estudo'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin/studies')}
          className="px-6 py-2.5 text-sm rounded-lg border border-border text-text-secondary hover:text-text-primary hover:border-border-hover transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
