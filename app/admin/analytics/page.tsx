import { BarChart3 } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const isUmamiConfigured =
    !!process.env.UMAMI_API_KEY && !!process.env.UMAMI_API_URL;

  if (!isUmamiConfigured) {
    return (
      <div>
        <h1 className="text-2xl font-display font-bold mb-8">Analytics</h1>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <BarChart3 size={48} className="text-text-muted mb-4" />
          <p className="text-text-secondary mb-2">
            Analytics não configurado
          </p>
          <p className="text-sm text-text-muted max-w-md">
            Configure o Umami self-hosted e adicione{' '}
            <code className="text-accent bg-bg-tertiary px-1.5 py-0.5 rounded text-xs">
              UMAMI_API_KEY
            </code>{' '}
            e{' '}
            <code className="text-accent bg-bg-tertiary px-1.5 py-0.5 rounded text-xs">
              UMAMI_API_URL
            </code>{' '}
            nas env vars para ativar.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-display font-bold mb-8">Analytics</h1>

      {/* Placeholder cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-10">
        {['Visitantes hoje', 'Esta semana', 'Este mês'].map((label) => (
          <div
            key={label}
            className="p-6 rounded-xl border border-border bg-bg-secondary/30"
          >
            <p className="text-xs text-text-muted font-display mb-2">
              {label}
            </p>
            <p className="text-3xl font-display font-bold">—</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-lg font-display font-semibold mb-4">
            Top 5 páginas
          </h2>
          <p className="text-sm text-text-muted">
            Conecte o Umami API para ver os dados.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-display font-semibold mb-4">
            Top 5 projetos
          </h2>
          <p className="text-sm text-text-muted">
            Conecte o Umami API para ver os dados.
          </p>
        </div>
      </div>
    </div>
  );
}
