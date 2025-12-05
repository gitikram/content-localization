import RegisterForm from '@/components/auth/RegisterForm';

export const metadata = {
  title: 'Sign Up | Localization SaaS',
  description: 'Create a new Localization SaaS account',
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <RegisterForm />
    </div>
  );
}
