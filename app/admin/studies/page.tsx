import Link from 'next/link';
import { isSupabaseConfigured } from '@/lib/supabase/helpers';
import { Plus } from 'lucide-react';
import { StudiesTable } from '@/components/admin/studies-table';

async function getAllStudies() {
  if (!isSupabaseConfigured) return [];
  const { createClient } = await import('@/lib/supabase/server');
  const supabase = createClient() as any;
  const { data } = await supabase
    .from('studies')
    .select('*')
    .order('created_at', { ascending: false });
  return data ?? [];
}

export default async function AdminStudiesPage() {
  const studies = await getAllStudies();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-display font-bold">Estudos</h1>
        <Link
          href="/admin/studies/new"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm bg-accent text-bg-primary rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus size={16} />
          Novo estudo
        </Link>
      </div>

      {studies.length === 0 ? (
        <p className="text-sm text-text-muted py-12 text-center">
          Nenhum estudo cadastrado.
        </p>
      ) : (
        <StudiesTable studies={studies} />
      )}
    </div>
  );
}
