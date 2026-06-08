'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Globe,
  Clock,
  Building2,
  Search,
  Inbox,
  Navigation,
} from 'lucide-react';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { useStateDetail } from '@/hooks/useStates';
import { Skeleton } from '@/components/common/Skeleton';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { cn } from '@/lib/utils';

interface StateDetailClientProps {
  stateIso2: string;
}

function InfoCard({
  icon: Icon,
  label,
  value,
  mono = false,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-sm">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/40">
        <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          {label}
        </p>
        <p
          className={cn(
            'mt-0.5 text-sm font-semibold text-gray-900 dark:text-white truncate',
            mono && 'font-mono'
          )}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

export function StateDetailClient({ stateIso2 }: StateDetailClientProps) {
  const { data, isLoading, isError, refetch } = useStateDetail(stateIso2);
  const [search, setSearch] = useState('');

  const filteredCities = useMemo(() => {
    if (!data?.cities) return [];
    const q = search.trim().toLowerCase();
    if (!q) return data.cities;
    return data.cities.filter((c) => c.name.toLowerCase().includes(q));
  }, [data?.cities, search]);

  const state = data?.state;
  const totalCities = data?.cities.length ?? 0;

  // ── Loading skeleton ──────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-350">
        {/* Back + title skeleton */}
        <div className="flex items-center gap-3">
          <Skeleton className="h-8 w-8 rounded-lg" />
          <Skeleton className="h-7 w-48" />
        </div>

        {/* Info cards skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-xl border border-gray-200 dark:border-gray-800 p-4"
              aria-hidden="true"
            >
              <Skeleton className="h-9 w-9 rounded-lg shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
          ))}
        </div>

        {/* Cities grid skeleton */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-4 space-y-4">
          <Skeleton className="h-5 w-40" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
            {Array.from({ length: 24 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-full rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── Error ─────────────────────────────────────────────────────────────────
  if (isError || !state) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 max-w-350">
        <div className="flex flex-col items-center gap-4 py-24">
          <Building2 className="h-10 w-10 text-gray-300 dark:text-gray-600" aria-hidden="true" />
          <div className="text-center">
            <p className="text-base font-semibold text-gray-900 dark:text-white">
              Could not load state data
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              The state &ldquo;{stateIso2}&rdquo; might not exist or the API is unreachable.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => refetch()}>
              Try again
            </Button>
            <Link href="/dashboard/states">
              <Button variant="ghost">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to States
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isLarge = totalCities > 30;
  const isMedium = totalCities >= 15 && totalCities <= 30;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-350">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/states"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-500 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shadow-sm shrink-0"
            aria-label="Back to States"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{state.name}</h1>
              <span className="font-mono text-sm font-semibold px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                {state.iso2}
              </span>
              <Badge variant={isLarge ? 'primary' : isMedium ? 'purple' : 'default'}>
                {isLarge ? 'Large State' : isMedium ? 'Medium State' : 'Small State/UT'}
              </Badge>
            </div>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
              {totalCities} {totalCities === 1 ? 'district / city' : 'districts & cities'}
            </p>
          </div>
        </div>
      </div>

      {/* ── Info Cards ─────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <InfoCard icon={MapPin} label="ISO2 Code" value={state.iso2} mono />
        <InfoCard
          icon={Navigation}
          label="Latitude"
          value={`${parseFloat(state.latitude).toFixed(6)}°`}
          mono
        />
        <InfoCard
          icon={Globe}
          label="Longitude"
          value={`${parseFloat(state.longitude).toFixed(6)}°`}
          mono
        />
        <InfoCard icon={Clock} label="Timezone" value={state.timezone} />
      </div>

      {/* ── Cities / Districts grid ─────────────────────────────────────────── */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
        {/* Header */}
        <div className="flex flex-col gap-3 border-b border-gray-200 dark:border-gray-800 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Building2 className="h-4 w-4 text-violet-500" aria-hidden="true" />
              Districts &amp; Cities
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {filteredCities.length}{' '}
              {filteredCities.length === 1 ? 'result' : 'results'}
              {search && ` for "${search}"`}
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search cities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 pl-9 pr-3 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              aria-label="Search districts and cities"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="p-4">
          {filteredCities.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16">
              <Inbox
                className="h-8 w-8 text-gray-300 dark:text-gray-600"
                aria-hidden="true"
              />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {search ? `No cities matching "${search}"` : 'No cities found'}
              </p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              <ul
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2"
                role="list"
                aria-label={`Cities and districts in ${state.name}`}
              >
                {filteredCities.map((city, index) => (
                  <motion.li
                    key={city.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.15, delay: Math.min(index * 0.01, 0.3) }}
                    className="group flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-700 dark:hover:text-blue-300 transition-all duration-100"
                  >
                    <div
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400 dark:bg-violet-500 group-hover:bg-blue-500 transition-colors"
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{city.name}</span>
                  </motion.li>
                ))}
              </ul>
            </AnimatePresence>
          )}
        </div>

        {/* Footer count */}
        {filteredCities.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-800 px-4 py-2.5">
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Showing {filteredCities.length} of {totalCities} entries
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
