'use client';

import Link from 'next/link';
import { Pencil, Trash2 } from 'lucide-react';
import { toggleProjectField, deleteProject } from '@/app/admin/actions';
import type { Project } from '@/lib/supabase/helpers';

export function ProjectsTable({ projects }: { projects: Project[] }) {
  async function handleDelete(id: string, title: string) {
    if (!confirm(`Deletar "${title}"?`)) return;
    await deleteProject(id);
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-text-muted">
            <th className="pb-3 font-display font-normal">Título</th>
            <th className="pb-3 font-display font-normal">Categoria</th>
            <th className="pb-3 font-display font-normal text-center">Featured</th>
            <th className="pb-3 font-display font-normal text-center">Mais visto</th>
            <th className="pb-3 font-display font-normal text-center">Publicado</th>
            <th className="pb-3 font-display font-normal text-right">Ações</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr
              key={p.id}
              className="border-b border-border/50 hover:bg-bg-secondary/30 transition-colors"
            >
              <td className="py-3 pr-4">
                <span className="font-medium">{p.title_pt}</span>
                <span className="text-xs text-text-muted ml-2">/{p.slug}</span>
              </td>
              <td className="py-3 pr-4">
                <span className="text-xs px-2 py-0.5 rounded bg-bg-tertiary text-text-secondary border border-border">
                  {p.category ?? '—'}
                </span>
              </td>
              <td className="py-3 text-center">
                <button
                  onClick={() =>
                    toggleProjectField(p.id, 'featured', !p.featured)
                  }
                  className={`w-4 h-4 rounded border transition-colors ${
                    p.featured
                      ? 'bg-accent border-accent'
                      : 'border-border hover:border-border-hover'
                  }`}
                />
              </td>
              <td className="py-3 text-center">
                <button
                  onClick={() =>
                    toggleProjectField(p.id, 'most_viewed', !p.most_viewed)
                  }
                  className={`w-4 h-4 rounded border transition-colors ${
                    p.most_viewed
                      ? 'bg-accent border-accent'
                      : 'border-border hover:border-border-hover'
                  }`}
                />
              </td>
              <td className="py-3 text-center">
                <button
                  onClick={() =>
                    toggleProjectField(p.id, 'published', !p.published)
                  }
                  className={`w-4 h-4 rounded border transition-colors ${
                    p.published
                      ? 'bg-accent border-accent'
                      : 'border-border hover:border-border-hover'
                  }`}
                />
              </td>
              <td className="py-3 text-right">
                <div className="inline-flex items-center gap-2">
                  <Link
                    href={`/admin/projects/${p.id}`}
                    className="p-1.5 rounded hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <Pencil size={14} />
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id, p.title_pt)}
                    className="p-1.5 rounded hover:bg-red-400/10 text-text-secondary hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
