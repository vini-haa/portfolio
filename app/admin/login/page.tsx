'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/admin/auth/callback`,
      },
    });

    setLoading(false);

    if (authError) {
      setError(authError.message);
    } else {
      setSent(true);
    }
  }

  return (
    <html lang="pt" className="dark">
      <body className="bg-[#0c0c0e] text-[#e8e8ed] min-h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold tracking-tight mb-2" style={{ fontFamily: 'monospace' }}>
              va<span className="text-[#2dd4bf]">.</span> admin
            </h1>
            <p className="text-sm text-[#6b7280]">
              Faça login com seu e-mail
            </p>
          </div>

          {sent ? (
            <div className="p-4 rounded-lg border border-[#2dd4bf]/20 bg-[#2dd4bf]/5 text-center">
              <p className="text-sm text-[#2dd4bf]">
                Link enviado para <strong>{email}</strong>
              </p>
              <p className="text-xs text-[#6b7280] mt-2">
                Verifique sua caixa de entrada
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-[#6b7280] mb-1.5"
                  style={{ fontFamily: 'monospace' }}
                >
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="admin@viniandrade.dev"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#1f1f23] bg-[#141416] text-[#e8e8ed] placeholder:text-[#3f3f46] text-sm focus:outline-none focus:border-[#2dd4bf]/50 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-2.5 bg-[#2dd4bf] text-[#0c0c0e] font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 text-sm"
              >
                {loading ? 'Enviando...' : 'Enviar magic link'}
              </button>

              {error && (
                <p className="text-sm text-red-400 text-center">{error}</p>
              )}
            </form>
          )}
        </div>
      </body>
    </html>
  );
}
