'use client';

import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { fetchAllStatesWithDistrictCounts, fetchStateWithCities } from '@/services/stateApi';
import { QUERY_KEYS, DEFAULT_PAGE_SIZE } from '@/constants';
import type { StateWithCount, SortState } from '@/types';

export function useStates() {
  return useQuery({
    queryKey: QUERY_KEYS.STATES,
    queryFn: fetchAllStatesWithDistrictCounts,
    staleTime: 5 * 60 * 1_000, // 5 minutes
    gcTime: 30 * 60 * 1_000, // 30 minutes
    retry: 3,
    retryDelay: (attempt) => Math.min(1_000 * 2 ** attempt, 30_000),
  });
}

export function useStatesTable(data: StateWithCount[] = []) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortState>({ column: null, direction: null });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const filtered = useMemo(() => {
    let result = [...data];

    if (search.trim()) {
      const lower = search.toLowerCase();
      result = result.filter((s) => s.name.toLowerCase().includes(lower));
    }

    if (sort.column && sort.direction) {
      result.sort((a, b) => {
        const aVal = a[sort.column as keyof StateWithCount];
        const bVal = b[sort.column as keyof StateWithCount];

        if (typeof aVal === 'string' && typeof bVal === 'string') {
          const cmp = aVal.localeCompare(bVal);
          return sort.direction === 'asc' ? cmp : -cmp;
        }
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sort.direction === 'asc' ? aVal - bVal : bVal - aVal;
        }
        return 0;
      });
    }

    return result;
  }, [data, search, sort]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleSort = (column: string) => {
    setSort((prev) => ({
      column,
      direction:
        prev.column === column
          ? prev.direction === 'asc'
            ? 'desc'
            : prev.direction === 'desc'
              ? null
              : 'asc'
          : 'asc',
    }));
    setPage(1);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return {
    rows: paginated,
    total,
    totalPages,
    page,
    pageSize,
    search,
    sort,
    setPage,
    setPageSize: (size: number) => {
      setPageSize(size);
      setPage(1);
    },
    handleSort,
    handleSearch,
  };
}

export function useDashboardStats(data: StateWithCount[] = []) {
  return useMemo(() => {
    const totalStates = data.length;
    const totalDistricts = data.reduce((sum, s) => sum + s.districtCount, 0);
    const maxDistricts = Math.max(...data.map((s) => s.districtCount), 0);
    const avgDistricts = totalStates > 0 ? Math.round(totalDistricts / totalStates) : 0;
    const stateWithMost = data.find((s) => s.districtCount === maxDistricts);

    return {
      totalStates,
      totalDistricts,
      avgDistricts,
      maxDistricts,
      stateWithMost: stateWithMost?.name ?? 'N/A',
    };
  }, [data]);
}

export function useStateDetail(stateIso2: string) {
  return useQuery({
    queryKey: [...QUERY_KEYS.STATES, stateIso2, 'detail'],
    queryFn: () => fetchStateWithCities(stateIso2),
    enabled: !!stateIso2,
    staleTime: 5 * 60 * 1_000,
    gcTime: 30 * 60 * 1_000,
    retry: 2,
  });
}
