import { isSupabaseConfigured } from '@/lib/supabase/helpers';
import { MessagesView } from '@/components/admin/messages-view';

async function getMessages() {
  if (!isSupabaseConfigured) return [];
  const { createClient } = await import('@/lib/supabase/server');
  const supabase = createClient() as any;
  const { data } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });
  return data ?? [];
}

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return (
    <div>
      <h1 className="text-2xl font-display font-bold mb-8">Mensagens</h1>

      {messages.length === 0 ? (
        <p className="text-sm text-text-muted py-12 text-center">
          Nenhuma mensagem recebida.
        </p>
      ) : (
        <MessagesView messages={messages} />
      )}
    </div>
  );
}
