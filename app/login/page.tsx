import type { Metadata } from 'next';
import { LoginForm } from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Bishopric Sign In',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center p-6">
      <div className="w-full max-w-md">
        <h1 className="mb-2 text-center text-2xl font-bold text-gray-900 dark:text-white">
          Bishopric Portal Sign In
        </h1>
        <p className="mb-6 text-center text-sm text-gray-600 dark:text-gray-300">
          Sign in to schedule, edit, or remove sacrament meetings.
        </p>
        <LoginForm />
      </div>
    </main>
  );
}