'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useStates } from '@/hooks/useStates';
import { Skeleton } from '@/components/common/Skeleton';
import { Badge } from '@/components/common/Badge';
import { cn } from '@/lib/utils';

export function AnalyticsPageClient() {
  const { data = [], isLoading } = useStates();

  const sorted = useMemo(
    () => [...data].sort((a, b) => b.districtCount - a.districtCount),
    [data]
  );

  const max = sorted[0]?.districtCount ?? 1;
  const totalDistricts = data.reduce((s, d) => s + d.districtCount, 0);

  const buckets = useMemo(() => {
    const large = data.filter((s) => s.districtCount > 30);
    const medium = data.filter((s) => s.districtCount >= 15 && s.districtCount <= 30);
    const small = data.filter((s) => s.districtCount < 15);
    return { large, medium, small };
  }, [data]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px]">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Visual breakdown of district distribution across India
        </p>
      </div>

      {/* Distribution buckets */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: 'Large States',
            sublabel: '> 30 districts',
            count: buckets.large.length,
            variant: 'primary' as const,
            color: 'blue',
          },
          {
            label: 'Medium States',
            sublabel: '15–30 districts',
            count: buckets.medium.length,
            variant: 'purple' as const,
            color: 'purple',
          },
          {
            label: 'Small States/UTs',
            sublabel: '< 15 districts',
            count: buckets.small.length,
            variant: 'default' as const,
            color: 'gray',
          },
        ].map((b, i) => (
          <motion.div
            key={b.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {b.label}
              </span>
              <Badge variant={b.variant}>{b.sublabel}</Badge>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white tabular-nums">
              {isLoading ? '—' : b.count}
            </p>
            {!isLoading && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {data.length > 0 ? Math.round((b.count / data.length) * 100) : 0}% of all states
              </p>
            )}
          </motion.div>
        ))}
      </div>

      {/* Bar chart */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
          District Count by State
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-5">
          Total districts: {isLoading ? '—' : totalDistricts}
        </p>

        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-6 flex-1" />
                <Skeleton className="h-4 w-8" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2.5">
            {sorted.map((state, i) => {
              const pct = (state.districtCount / max) * 100;
              const isTop = i < 5;

              return (
                <motion.div
                  key={state.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Math.min(i * 0.02, 0.4), duration: 0.3 }}
                  className="flex items-center gap-3"
                >
                  <span
                    className={cn(
                      'w-40 shrink-0 truncate text-xs',
                      isTop
                        ? 'font-semibold text-gray-900 dark:text-white'
                        : 'text-gray-600 dark:text-gray-400'
                    )}
                    title={state.name}
                  >
                    {state.name}
                  </span>
                  <div className="flex-1 h-6 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800">
                    <motion.div
                      className={cn(
                        'h-full rounded-md',
                        isTop
                          ? 'bg-gradient-to-r from-blue-500 to-violet-500'
                          : 'bg-gradient-to-r from-blue-400/60 to-violet-400/60'
                      )}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: Math.min(i * 0.02, 0.4) + 0.1, duration: 0.5, ease: 'easeOut' }}
                    />
                  </div>
                  <span
                    className={cn(
                      'w-8 shrink-0 text-right text-xs tabular-nums',
                      isTop
                        ? 'font-bold text-gray-900 dark:text-white'
                        : 'text-gray-500 dark:text-gray-400'
                    )}
                  >
                    {state.districtCount}
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
