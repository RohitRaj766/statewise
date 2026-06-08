'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Building2,
  MapPin,
  Inbox,
} from 'lucide-react';
import Link from 'next/link';
import { useStatesTable } from '@/hooks/useStates';
import { SkeletonTableRow } from '@/components/common/Skeleton';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { cn } from '@/lib/utils';
import type { StateWithCount, SortState } from '@/types';
import { PAGE_SIZES } from '@/constants';

interface StatesTableProps {
  data: StateWithCount[];
  isLoading: boolean;
  isError: boolean;
  onRetry?: () => void;
}

function SortIcon({ column, sort }: { column: string; sort: SortState }) {
  if (sort.column !== column) {
    return <ArrowUpDown className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />;
  }
  if (sort.direction === 'asc') {
    return <ArrowUp className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />;
  }
  if (sort.direction === 'desc') {
    return <ArrowDown className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />;
  }
  return <ArrowUpDown className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />;
}

function DistrictBar({ count, max }: { count: number; max: number }) {
  const pct = max > 0 ? (count / max) * 100 : 0;
  return (
    <div className="flex items-center gap-2">
      <div
        className="h-1.5 w-20 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"
        aria-hidden="true"
      >
        <motion.div
          className="h-full rounded-full bg-linear-to-r from-blue-500 to-violet-500"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      <span className="tabular-nums text-sm font-semibold text-gray-900 dark:text-white">
        {count}
      </span>
    </div>
  );
}

export function StatesTable({ data, isLoading, isError, onRetry }: StatesTableProps) {
  const {
    rows,
    total,
    totalPages,
    page,
    pageSize,
    search,
    sort,
    setPage,
    setPageSize,
    handleSort,
    handleSearch,
  } = useStatesTable(data);

  const maxDistricts = Math.max(...data.map((s) => s.districtCount), 0);
  const startItem = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, total);

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
      {/* Table Header / Controls */}
      <div className="flex flex-col gap-3 border-b border-gray-200 dark:border-gray-800 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <MapPin className="h-4 w-4 text-blue-500" aria-hidden="true" />
            States &amp; Districts
          </h2>
          {!isLoading && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {total} {total === 1 ? 'result' : 'results'}
              {search && ` for "${search}"`}
            </p>
          )}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search states..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="h-9 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 pl-9 pr-3 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            aria-label="Search states and districts"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full" role="table" aria-label="States and Districts data">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 w-12"
              >
                #
              </th>
              <th scope="col" className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                  aria-label={`Sort by State Name${sort.column === 'name' ? (sort.direction === 'asc' ? ' (currently ascending)' : ' (currently descending)') : ''}`}
                >
                  State Name
                  <SortIcon column="name" sort={sort} />
                </button>
              </th>
              <th
                scope="col"
                className="hidden lg:table-cell px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
              >
                ISO2
              </th>
              <th
                scope="col"
                className="hidden xl:table-cell px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
              >
                Latitude
              </th>
              <th
                scope="col"
                className="hidden xl:table-cell px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
              >
                Longitude
              </th>
              <th scope="col" className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('districtCount')}
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                  aria-label={`Sort by District Count${sort.column === 'districtCount' ? (sort.direction === 'asc' ? ' (currently ascending)' : ' (currently descending)') : ''}`}
                >
                  Districts
                  <SortIcon column="districtCount" sort={sort} />
                </button>
              </th>
              <th
                scope="col"
                className="hidden sm:table-cell px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
              >
                Category
              </th>
              <th scope="col" className="px-4 py-3 w-10">
                <span className="sr-only">View</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {isLoading ? (
              Array.from({ length: pageSize }).map((_, i) => (
                <SkeletonTableRow key={i} cols={8} />
              ))
            ) : isError ? (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <Building2
                      className="h-8 w-8 text-gray-300 dark:text-gray-600"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        Failed to load data
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        Check your connection and try again
                      </p>
                    </div>
                    {onRetry && (
                      <Button variant="outline" size="sm" onClick={onRetry}>
                        Retry
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <Inbox
                      className="h-8 w-8 text-gray-300 dark:text-gray-600"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        No results found
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        Try adjusting your search query
                      </p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              <AnimatePresence mode="popLayout">
                {rows.map((state, index) => {
                  const rowNumber = (page - 1) * pageSize + index + 1;
                  const isLarge = state.districtCount > 30;
                  const isMedium = state.districtCount >= 15 && state.districtCount <= 30;

                  return (
                    <motion.tr
                      key={state.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.02 }}
                      className="group hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition-colors duration-100 cursor-pointer"
                    >
                      <td className="px-4 py-3 text-sm text-gray-400 dark:text-gray-600 tabular-nums">
                        {rowNumber}
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`/dashboard/states/${state.iso2}`}
                          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                          aria-label={`View details for ${state.name}`}
                        >
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-linear-to-br from-blue-100 to-violet-100 dark:from-blue-900/30 dark:to-violet-900/30 text-xs font-bold text-blue-700 dark:text-blue-300">
                            {state.name.charAt(0)}
                          </div>
                          <span className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {state.name}
                          </span>
                        </Link>
                      </td>
                      <td className="hidden lg:table-cell px-4 py-3">
                        <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                          {state.iso2}
                        </span>
                      </td>
                      <td className="hidden xl:table-cell px-4 py-3 tabular-nums text-sm text-gray-600 dark:text-gray-400">
                        {parseFloat(state.latitude).toFixed(4)}°
                      </td>
                      <td className="hidden xl:table-cell px-4 py-3 tabular-nums text-sm text-gray-600 dark:text-gray-400">
                        {parseFloat(state.longitude).toFixed(4)}°
                      </td>
                      <td className="px-4 py-3">
                        <DistrictBar count={state.districtCount} max={maxDistricts} />
                      </td>
                      <td className="hidden sm:table-cell px-4 py-3">
                        <Badge
                          variant={isLarge ? 'primary' : isMedium ? 'purple' : 'default'}
                        >
                          {isLarge ? 'Large' : isMedium ? 'Medium' : 'Small'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`/dashboard/states/${state.iso2}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 dark:hover:text-blue-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          aria-label={`View ${state.name} details`}
                          tabIndex={-1}
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!isLoading && !isError && total > 0 && (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-200 dark:border-gray-800 px-4 py-3 sm:flex-row">
          {/* Info */}
          <div className="flex items-center gap-3">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Showing{' '}
              <strong className="text-gray-900 dark:text-white">{startItem}</strong> to{' '}
              <strong className="text-gray-900 dark:text-white">{endItem}</strong> of{' '}
              <strong className="text-gray-900 dark:text-white">{total}</strong> results
            </p>

            <label className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
              <span>Show</span>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-1.5 py-0.5 text-xs text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Rows per page"
              >
                {PAGE_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Page buttons */}
          <div
            className="flex items-center gap-1"
            role="navigation"
            aria-label="Table pagination"
          >
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setPage(1)}
              disabled={page === 1}
              aria-label="First page"
            >
              <span className="text-xs">«</span>
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 1}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                      page === pageNum
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    )}
                    aria-label={`Go to page ${pageNum}`}
                    aria-current={page === pageNum ? 'page' : undefined}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setPage((p) => p + 1)}
              disabled={page === totalPages}
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
              aria-label="Last page"
            >
              <span className="text-xs">»</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
