import { notFound } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/supabase/helpers';
import { ProjectForm } from '@/components/admin/project-form';

async function getProject(id: string) {
  if (!isSupabaseConfigured) return null;
  const { createClient } = await import('@/lib/supabase/server');
  const supabase = createClient() as any;
  const { data } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single();
  return data ?? null;
}

export default async function EditProjectPage({
  params,
}: {
  params: { id: string };
}) {
  const project = await getProject(params.id);
  if (!project) notFound();

  return (
    <div>
      <h1 className="text-2xl font-display font-bold mb-8">
        Editar projeto
      </h1>
      <ProjectForm project={project} />
    </div>
  );
}
