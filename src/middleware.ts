import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
// Protects authenticated routes and demonstrates role-based access using Supabase Auth.
// Runs before every request matching the configured paths.

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });
  // Get the current session from cookies (httpOnly, secure)

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const pathname = req.nextUrl.pathname;
  const isProtected = pathname.startsWith('/dashboard');

  if (isProtected && !session) {
    // Redirect unauthenticated users to login and preserve the intended path
    const redirectUrl = req.nextUrl.clone();
    redirectUrl.pathname = '/login';
    redirectUrl.searchParams.set('redirectedFrom', pathname);
    return NextResponse.redirect(redirectUrl);
  }

  // Role-based guard example (only admins on /dashboard/admin)
  if (pathname.startsWith('/dashboard/admin') && session?.user) {
    const role = (session.user.user_metadata as any)?.role ?? 'user';
    if (role !== 'admin') {
      const redirectUrl = req.nextUrl.clone();
      redirectUrl.pathname = '/dashboard';
      return NextResponse.redirect(redirectUrl);
    }
  }

  // If user visits /login while already authenticated, redirect to dashboard (SSR-safe)
  if (pathname === '/login' && session?.user) {
    const redirectUrl = req.nextUrl.clone();
    redirectUrl.pathname = '/dashboard';
    return NextResponse.redirect(redirectUrl);
  }

  return res;
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
};
