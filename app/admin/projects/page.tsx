import Link from 'next/link';
import { isSupabaseConfigured } from '@/lib/supabase/helpers';
import { Plus } from 'lucide-react';
import { ProjectsTable } from '@/components/admin/projects-table';

async function getAllProjects() {
  if (!isSupabaseConfigured) return [];
  const { createClient } = await import('@/lib/supabase/server');
  const supabase = createClient() as any;
  const { data } = await supabase
    .from('projects')
    .select('*')
    .order('order_index', { ascending: true });
  return data ?? [];
}

export default async function AdminProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-display font-bold">Projetos</h1>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm bg-accent text-bg-primary rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus size={16} />
          Novo projeto
        </Link>
      </div>

      {projects.length === 0 ? (
        <p className="text-sm text-text-muted py-12 text-center">
          Nenhum projeto cadastrado.
        </p>
      ) : (
        <ProjectsTable projects={projects} />
      )}
    </div>
  );
}
