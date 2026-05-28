import { isSupabaseConfigured } from '@/lib/supabase/helpers';
import { SettingsForm } from '@/components/admin/settings-form';

async function getSettings() {
  if (!isSupabaseConfigured) {
    return {
      availability_status: 'available',
      availability_label_pt: 'Disponível para projetos',
      availability_label_en: 'Available for projects',
      response_time: '< 24h',
      now_content_pt: '',
      now_content_en: '',
    };
  }
  const { createClient } = await import('@/lib/supabase/server');
  const supabase = createClient() as any;
  const { data } = await supabase.from('settings').select('*');

  const settings: Record<string, string> = {};
  if (data) {
    for (const row of data) {
      settings[row.key] = row.value;
    }
  }
  return {
    availability_status: settings.availability_status ?? 'available',
    availability_label_pt: settings.availability_label_pt ?? '',
    availability_label_en: settings.availability_label_en ?? '',
    response_time: settings.response_time ?? '< 24h',
    now_content_pt: settings.now_content_pt ?? '',
    now_content_en: settings.now_content_en ?? '',
  };
}

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div>
      <h1 className="text-2xl font-display font-bold mb-8">Configurações</h1>
      <SettingsForm settings={settings} />
    </div>
  );
}
