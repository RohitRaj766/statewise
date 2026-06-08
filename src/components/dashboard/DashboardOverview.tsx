'use client';

import { useStates, useDashboardStats } from '@/hooks/useStates';
import { StatsCards } from './StatsCards';
import { StatesTable } from './StatesTable';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { formatRelativeTime } from '@/lib/utils';

export function DashboardOverview() {
  const { data, isLoading, isError, refetch, dataUpdatedAt } = useStates();
  const stats = useDashboardStats(data ?? []);

  const lastUpdated = dataUpdatedAt
    ? formatRelativeTime(new Date(dataUpdatedAt))
    : undefined;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px]">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Real-time data for all Indian states and union territories
        </p>
      </div>

      {/* Stats */}
      <ErrorBoundary>
        <StatsCards
          totalStates={stats.totalStates}
          totalDistricts={stats.totalDistricts}
          avgDistricts={stats.avgDistricts}
          isLoading={isLoading}
          lastUpdated={lastUpdated}
        />
      </ErrorBoundary>

      {/* States Table */}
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
