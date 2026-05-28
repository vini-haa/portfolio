import Link from 'next/link';
import { isSupabaseConfigured } from '@/lib/supabase/helpers';
import {
  FolderKanban,
  BookOpen,
  Mail,
  ArrowRight,
} from 'lucide-react';

async function getDashboardData() {
  if (!isSupabaseConfigured) {
    return { projectsCount: 0, studiesCount: 0, unreadCount: 0, recentMessages: [] as any[] };
  }
  const { createClient } = await import('@/lib/supabase/server');
  const supabase = createClient() as any;

  const [projects, studies, unread, messages] = await Promise.all([
    supabase.from('projects').select('id', { count: 'exact', head: true }),
    supabase.from('studies').select('id', { count: 'exact', head: true }),
    supabase
      .from('contact_messages')
      .select('id', { count: 'exact', head: true })
      .eq('read', false),
    supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  return {
    projectsCount: projects.count ?? 0,
    studiesCount: studies.count ?? 0,
    unreadCount: unread.count ?? 0,
    recentMessages: messages.data ?? [],
  };
}

export default async function AdminDashboard() {
  const { projectsCount, studiesCount, unreadCount, recentMessages } =
    await getDashboardData();

  const cards = [
    {
      label: 'Projetos',
      count: projectsCount,
      icon: FolderKanban,
      href: '/admin/projects',
    },
    {
      label: 'Estudos',
      count: studiesCount,
      icon: BookOpen,
      href: '/admin/studies',
    },
    {
      label: 'Mensagens não lidas',
      count: unreadCount,
      icon: Mail,
      href: '/admin/messages',
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-display font-bold mb-8">Dashboard</h1>

      {/* Summary cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-10">
        {cards.map(({ label, count, icon: Icon, href }) => (
          <Link
            key={href}
            href={href}
            className="group p-6 rounded-xl border border-border bg-bg-secondary/30 hover:border-border-hover transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <Icon size={20} className="text-text-muted" />
              <ArrowRight
                size={14}
                className="text-text-muted group-hover:text-accent transition-colors"
              />
            </div>
            <p className="text-3xl font-display font-bold">{count}</p>
            <p className="text-sm text-text-secondary">{label}</p>
          </Link>
        ))}
      </div>

      {/* Recent messages */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-display font-semibold">
            Mensagens recentes
          </h2>
          <Link
            href="/admin/messages"
            className="text-sm text-text-secondary hover:text-accent transition-colors"
          >
            Ver todas
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <p className="text-sm text-text-muted py-8 text-center">
            Nenhuma mensagem ainda.
          </p>
        ) : (
          <div className="space-y-2">
            {recentMessages.map((msg: any) => (
              <div
                key={msg.id}
                className={`p-4 rounded-lg border transition-colors ${
                  msg.read
                    ? 'border-border bg-bg-secondary/20'
                    : 'border-accent/20 bg-accent/5'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium">{msg.name}</p>
                  <span className="text-xs text-text-muted">
                    {new Date(msg.created_at).toLocaleDateString('pt-BR')}
                  </span>
                </div>
                <p className="text-xs text-text-muted mb-1">{msg.email}</p>
                <p className="text-sm text-text-secondary line-clamp-1">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
