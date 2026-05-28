'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { saveProject, uploadScreenshot } from '@/app/admin/actions';
import type { Project } from '@/lib/supabase/helpers';

const categories = [
  { value: '', label: '— Selecionar —' },
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'automation', label: 'Automação' },
  { value: 'saas', label: 'SaaS' },
  { value: 'study', label: 'Estudo' },
  { value: 'tool', label: 'Ferramenta' },
  { value: 'ai', label: 'IA' },
];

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

export function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const [slug, setSlug] = useState(project?.slug ?? '');
  const [screenshotUrl, setScreenshotUrl] = useState(project?.screenshot ?? '');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!project) {
      setSlug(slugify(e.target.value));
    }
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    const result = await uploadScreenshot(fd);
    setUploading(false);
    if (result.url) {
      setScreenshotUrl(result.url);
    } else {
      setError(result.error ?? 'Upload failed');
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    formData.set('screenshot_url', screenshotUrl);

    const result = await saveProject(formData);
    setSaving(false);

    if (result?.error) {
      setError(result.error);
    } else {
      router.push('/admin/projects');
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {project && <input type="hidden" name="id" value={project.id} />}

      {/* Slug */}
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

      {/* Titles */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Título (PT)</label>
          <input
            name="title_pt"
            defaultValue={project?.title_pt ?? ''}
            required
            onChange={handleTitleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Título (EN)</label>
          <input
            name="title_en"
            defaultValue={project?.title_en ?? ''}
            required
            className={inputClass}
          />
        </div>
      </div>

      {/* Summaries */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Resumo (PT)</label>
          <textarea
            name="summary_pt"
            defaultValue={project?.summary_pt ?? ''}
            rows={2}
            className={inputClass + ' resize-none'}
          />
        </div>
        <div>
          <label className={labelClass}>Resumo (EN)</label>
          <textarea
            name="summary_en"
            defaultValue={project?.summary_en ?? ''}
            rows={2}
            className={inputClass + ' resize-none'}
          />
        </div>
      </div>

      {/* Bodies */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Conteúdo HTML (PT)</label>
          <textarea
            name="body_pt"
            defaultValue={project?.body_pt ?? ''}
            rows={8}
            className={inputClass + ' resize-y font-code text-xs'}
          />
        </div>
        <div>
          <label className={labelClass}>Conteúdo HTML (EN)</label>
          <textarea
            name="body_en"
            defaultValue={project?.body_en ?? ''}
            rows={8}
            className={inputClass + ' resize-y font-code text-xs'}
          />
        </div>
      </div>

      {/* Stack */}
      <div>
        <label className={labelClass}>Stack (separado por vírgula)</label>
        <input
          name="stack"
          defaultValue={project?.stack?.join(', ') ?? ''}
          placeholder="Python, Next.js, Supabase"
          className={inputClass}
        />
      </div>

      {/* Results */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Resultado (PT)</label>
          <input
            name="result_pt"
            defaultValue={project?.result_pt ?? ''}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Resultado (EN)</label>
          <input
            name="result_en"
            defaultValue={project?.result_en ?? ''}
            className={inputClass}
          />
        </div>
      </div>

      {/* Category + Order */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>Categoria</label>
          <select
            name="category"
            defaultValue={project?.category ?? ''}
            className={inputClass}
          >
            {categories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Ordem</label>
          <input
            name="order_index"
            type="number"
            defaultValue={project?.order_index ?? 0}
            className={inputClass}
          />
        </div>
      </div>

      {/* URLs */}
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className={labelClass}>URL Demo</label>
          <input
            name="demo_url"
            defaultValue={project?.demo_url ?? ''}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>URL GitHub</label>
          <input
            name="github_url"
            defaultValue={project?.github_url ?? ''}
            className={inputClass}
          />
        </div>
      </div>

      {/* Screenshot upload */}
      <div>
        <label className={labelClass}>Screenshot</label>
        <div className="flex items-center gap-4">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUpload}
            className="text-sm text-text-secondary file:mr-3 file:px-3 file:py-1.5 file:rounded-lg file:border file:border-border file:bg-bg-tertiary file:text-text-secondary file:text-xs file:cursor-pointer hover:file:border-border-hover"
          />
          {uploading && (
            <span className="text-xs text-text-muted">Uploading...</span>
          )}
        </div>
        {screenshotUrl && (
          <p className="text-xs text-text-muted mt-1 truncate">
            {screenshotUrl}
          </p>
        )}
        <input type="hidden" name="screenshot_url" value={screenshotUrl} />
      </div>

      {/* Checkboxes */}
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
          <input
            name="featured"
            type="checkbox"
            defaultChecked={project?.featured ?? false}
            className="accent-accent"
          />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
          <input
            name="most_viewed"
            type="checkbox"
            defaultChecked={project?.most_viewed ?? false}
            className="accent-accent"
          />
          Mais visto
        </label>
        <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
          <input
            name="published"
            type="checkbox"
            defaultChecked={project?.published ?? true}
            className="accent-accent"
          />
          Publicado
        </label>
      </div>

      {/* Actions */}
      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-accent text-bg-primary font-medium text-sm rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {saving ? 'Salvando...' : project ? 'Atualizar' : 'Criar projeto'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin/projects')}
          className="px-6 py-2.5 text-sm rounded-lg border border-border text-text-secondary hover:text-text-primary hover:border-border-hover transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
