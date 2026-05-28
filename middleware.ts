import { NextResponse, type NextRequest } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing';

const intlMiddleware = createIntlMiddleware(routing);

const isSupabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin routes — check auth
  if (pathname.startsWith('/admin')) {
    // Allow login page and auth callback without auth
    if (pathname === '/admin/login' || pathname.startsWith('/admin/auth')) {
      return NextResponse.next();
    }

    if (!isSupabaseConfigured) {
      return NextResponse.next();
    }

    const { updateSession } = await import('@/lib/supabase/middleware');
    const { user, supabaseResponse } = await updateSession(request);

    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = '/admin/login';
      return NextResponse.redirect(url);
    }

    return supabaseResponse;
  }

  // All other routes — i18n middleware
  return intlMiddleware(request);
}

export const config = {
  matcher: ['/', '/(pt|en)/:path*', '/admin/:path*'],
};
