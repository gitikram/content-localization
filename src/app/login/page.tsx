import LoginForm from '@/components/auth/LoginForm';

export const metadata = {
  title: 'Sign In | Localization SaaS',
  description: 'Sign in to your Localization SaaS account',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <LoginForm />
    </div>
  );
}
