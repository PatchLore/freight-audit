import { Navigation } from '@/components/navigation';
import { Lock } from 'lucide-react';
import Link from 'next/link';

export default function DashboardClientPlaceholder() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="card mx-auto max-w-xl p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
            <Lock className="h-6 w-6 text-blue-600" />
          </div>
          <h1 className="text-lg font-semibold text-gray-900">
            Client Dashboard — Coming Soon
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            This is where you&apos;ll view your refund reports, claim status, and savings over time.
          </p>
          <p className="mt-3 text-xs text-gray-500">
            This area is available after you start your first refund review.
          </p>
          <Link href="/" className="btn-secondary mt-6 inline-flex">
            Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}


