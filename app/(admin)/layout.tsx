import { Suspense } from 'react';
import { auth } from '@/auth';
import { SignOutButton } from '@/components/SignOutButton';

async function LeaderBanner() {
  const session = await auth();

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-blue-200 dark:border-gray-700 bg-blue-50 dark:bg-gray-800 px-5 py-3">
      <div>
        <p className="text-sm font-semibold text-gray-900 dark:text-white">
          Leader Portal — Welcome, {session?.user?.name ?? 'Leader'}
        </p>
        {session?.user?.email && (
          <p className="text-xs text-gray-600 dark:text-gray-300">
            Signed in as {session.user.email}
          </p>
        )}
      </div>
      <SignOutButton />
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-4">
      <Suspense
        fallback={
          <div className="mb-6 h-14 w-full animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
        }
      >
        <LeaderBanner />
      </Suspense>
      {children}
    </div>
  );
}