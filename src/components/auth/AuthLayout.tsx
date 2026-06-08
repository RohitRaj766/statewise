import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { APP_NAME, ROUTES } from '@/constants';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  alternateText: string;
  alternateLink: string;
  alternateLinkLabel: string;
}

export function AuthLayout({
  children,
  title,
  subtitle,
  alternateText,
  alternateLink,
  alternateLinkLabel,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-violet-50/30 dark:from-gray-950 dark:via-blue-950/10 dark:to-violet-950/10 flex items-center justify-center m-auto p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-dot opacity-40" aria-hidden="true" />
      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center gap-2 font-bold text-gray-900 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
            aria-label={`${APP_NAME} - Back to home`}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 shadow-md">
              <MapPin className="h-5 w-5 text-white" aria-hidden="true" />
            </div>
            <span className="text-2xl tracking-tight">{APP_NAME}</span>
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl p-8 shadow-xl shadow-gray-900/5 dark:shadow-black/20">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{subtitle}</p>
          </div>

          {children}

          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            {alternateText}{' '}
            <Link
              href={alternateLink}
              className="font-semibold text-blue-600 dark:text-blue-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            >
              {alternateLinkLabel}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
