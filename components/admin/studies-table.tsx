'use client';

import Link from 'next/link';
import { Pencil, Trash2 } from 'lucide-react';
import { deleteStudy } from '@/app/admin/actions';
import type { Study } from '@/lib/supabase/helpers';

export function StudiesTable({ studies }: { studies: Study[] }) {
  async function handleDelete(id: string, title: string) {
    if (!confirm(`Deletar "${title}"?`)) return;
    await deleteStudy(id);
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-text-muted">
            <th className="pb-3 font-display font-normal">Título</th>
            <th className="pb-3 font-display font-normal">Tags</th>
            <th className="pb-3 font-display font-normal text-center">Publicado</th>
            <th className="pb-3 font-display font-normal">Data</th>
            <th className="pb-3 font-display font-normal text-right">Ações</th>
          </tr>
        </thead>
        <tbody>
          {studies.map((s) => (
            <tr
              key={s.id}
              className="border-b border-border/50 hover:bg-bg-secondary/30 transition-colors"
            >
              <td className="py-3 pr-4">
                <span className="font-medium">{s.title_pt}</span>
                <span className="text-xs text-text-muted ml-2">/{s.slug}</span>
              </td>
              <td className="py-3 pr-4">
                <div className="flex flex-wrap gap-1">
                  {s.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-1.5 py-0.5 rounded bg-bg-tertiary text-text-muted border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </td>
              <td className="py-3 text-center">
                <span
                  className={`inline-block w-2 h-2 rounded-full ${
                    s.published ? 'bg-emerald-400' : 'bg-text-muted'
                  }`}
                />
              </td>
              <td className="py-3 pr-4 text-text-muted text-xs">
                {new Date(s.created_at).toLocaleDateString('pt-BR')}
              </td>
              <td className="py-3 text-right">
                <div className="inline-flex items-center gap-2">
                  <Link
                    href={`/admin/studies/${s.id}`}
                    className="p-1.5 rounded hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <Pencil size={14} />
                  </Link>
                  <button
                    onClick={() => handleDelete(s.id, s.title_pt)}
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
