import { notFound } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/supabase/helpers';
import { StudyForm } from '@/components/admin/study-form';

async function getStudy(id: string) {
  if (!isSupabaseConfigured) return null;
  const { createClient } = await import('@/lib/supabase/server');
  const supabase = createClient() as any;
  const { data } = await supabase
    .from('studies')
    .select('*')
    .eq('id', id)
    .single();
  return data ?? null;
}

export default async function EditStudyPage({
  params,
}: {
  params: { id: string };
}) {
  const study = await getStudy(params.id);
  if (!study) notFound();

  return (
    <div>
      <h1 className="text-2xl font-display font-bold mb-8">Editar estudo</h1>
      <StudyForm study={study} />
    </div>
  );
}
