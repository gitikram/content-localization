import LoginForm from '@/components/auth/LoginForm';
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// Page metadata must be exported from a server component file.
// Keeping this file server-side avoids the "use client" + metadata conflict.
export const metadata = {
  title: 'Sign In | Localization SaaS',
  description: 'Sign in to your Localization SaaS account',
};

// Server Component: checks for an existing Supabase session from cookies.
// If a session exists, redirect to the dashboard before rendering the login form.
export default async function LoginPage() {
  const supabase = createServerComponentClient({ cookies });
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session?.user) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <LoginForm />
    </div>
  );
}
