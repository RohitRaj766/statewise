'use client';

import { useStates } from '@/hooks/useStates';
import { StatesTable } from './StatesTable';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

export function StatesPageClient() {
  const { data, isLoading, isError, refetch } = useStates();

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px]">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          States &amp; Districts
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Complete list of all Indian states, union territories and their district counts
        </p>
      </div>

      <ErrorBoundary>
        <StatesTable
          data={data ?? []}
          isLoading={isLoading}
          isError={isError}
          onRetry={refetch}
        />
      </ErrorBoundary>
    </div>
  );
}
