'use client';

import { markMessageRead, deleteMessage } from '@/app/admin/actions';
import { Check, Trash2 } from 'lucide-react';

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  created_at: string;
}

export function MessagesView({ messages }: { messages: Message[] }) {
  async function handleDelete(id: string) {
    if (!confirm('Deletar esta mensagem?')) return;
    await deleteMessage(id);
  }

  return (
    <div className="space-y-3">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`p-5 rounded-xl border transition-colors ${
            msg.read
              ? 'border-border bg-bg-secondary/20'
              : 'border-accent/20 bg-accent/5'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <p className="font-medium text-sm">{msg.name}</p>
                {!msg.read && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20 font-display">
                    NOVA
                  </span>
                )}
              </div>
              <p className="text-xs text-text-muted mb-2">{msg.email}</p>
              <p className="text-sm text-text-secondary whitespace-pre-wrap">
                {msg.message}
              </p>
              <p className="text-xs text-text-muted mt-3">
                {new Date(msg.created_at).toLocaleString('pt-BR')}
              </p>
            </div>

            <div className="flex items-center gap-1 flex-shrink-0">
              {!msg.read && (
                <button
                  onClick={() => markMessageRead(msg.id)}
                  className="p-1.5 rounded hover:bg-bg-tertiary text-text-secondary hover:text-accent transition-colors"
                  title="Marcar como lida"
                >
                  <Check size={14} />
                </button>
              )}
              <button
                onClick={() => handleDelete(msg.id)}
                className="p-1.5 rounded hover:bg-red-400/10 text-text-secondary hover:text-red-400 transition-colors"
                title="Deletar"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
