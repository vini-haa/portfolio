import { redirect } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/supabase/helpers';
import { AdminSidebar } from '@/components/admin/sidebar';
import '@/app/globals.css';

async function getUser() {
  if (!isSupabaseConfigured) return null;
  try {
    const { createClient } = await import('@/lib/supabase/server');
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  } catch {
    return null;
  }
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();

  if (!user && isSupabaseConfigured) {
    redirect('/admin/login');
  }

  return (
    <html lang="pt" className="dark">
      <body className="bg-bg-primary text-text-primary font-body antialiased">
        <div className="flex min-h-screen">
          <AdminSidebar email={user?.email ?? ''} />
          <main className="flex-1 ml-64 p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
