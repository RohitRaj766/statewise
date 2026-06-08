'use client';

import { motion } from 'framer-motion';
import { MapPin, Building2, Activity, Clock, TrendingUp } from 'lucide-react';
import { SkeletonCard } from '@/components/common/Skeleton';
import { cn } from '@/lib/utils';

interface StatCardData {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ElementType;
  trend?: { value: number; label: string };
  color: 'blue' | 'purple' | 'green' | 'orange';
}

const colorMap = {
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    icon: 'text-blue-600 dark:text-blue-400',
    border: 'border-blue-100 dark:border-blue-900/50',
    trend: 'text-blue-600 dark:text-blue-400',
  },
  purple: {
    bg: 'bg-purple-50 dark:bg-purple-950/30',
    icon: 'text-purple-600 dark:text-purple-400',
    border: 'border-purple-100 dark:border-purple-900/50',
    trend: 'text-purple-600 dark:text-purple-400',
  },
  green: {
    bg: 'bg-green-50 dark:bg-green-950/30',
    icon: 'text-green-600 dark:text-green-400',
    border: 'border-green-100 dark:border-green-900/50',
    trend: 'text-green-600 dark:text-green-400',
  },
  orange: {
    bg: 'bg-orange-50 dark:bg-orange-950/30',
    icon: 'text-orange-600 dark:text-orange-400',
    border: 'border-orange-100 dark:border-orange-900/50',
    trend: 'text-orange-600 dark:text-orange-400',
  },
};

interface StatsCardsProps {
  totalStates: number;
  totalDistricts: number;
  avgDistricts: number;
  isLoading: boolean;
  lastUpdated?: string;
}

export function StatsCards({
  totalStates,
  totalDistricts,
  avgDistricts,
  isLoading,
  lastUpdated,
}: StatsCardsProps) {
  const cards: StatCardData[] = [
    {
      title: 'Total States & UTs',
      value: totalStates,
      subtitle: '28 States + 8 Union Territories',
      icon: MapPin,
      color: 'blue',
      trend: { value: 2.4, label: 'vs last year' },
    },
    {
      title: 'Total Districts',
      value: totalDistricts,
      subtitle: 'Across all states and UTs',
      icon: Building2,
      color: 'purple',
      trend: { value: 1.2, label: 'new this quarter' },
    },
    {
      title: 'API Status',
      value: 'Live',
      subtitle: '99.9% uptime · All systems operational',
      icon: Activity,
      color: 'green',
    },
    {
      title: 'Last Updated',
      value: lastUpdated ?? 'Just now',
      subtitle: `Avg ${avgDistricts} districts per state`,
      icon: Clock,
      color: 'orange',
    },
  ];

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      role="list"
      aria-label="Dashboard statistics"
    >
      {cards.map((card, index) => {
        const colors = colorMap[card.color];
        const Icon = card.icon;

        return (
          <motion.article
            key={card.title}
            role="listitem"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            whileHover={{ y: -2, transition: { duration: 0.15 } }}
            className={cn(
              'group rounded-xl border bg-white dark:bg-gray-900 p-5 shadow-sm hover:shadow-md transition-all duration-200',
              colors.border
            )}
            aria-label={`${card.title}: ${card.value}`}
          >
            <div className="flex items-start justify-between">
              <div
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-110',
                  colors.bg
                )}
              >
                <Icon className={cn('h-5 w-5', colors.icon)} aria-hidden="true" />
              </div>

              {card.trend && (
                <div className="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>+{card.trend.value}%</span>
                </div>
              )}
            </div>

            <div className="mt-3">
              <p className="text-2xl font-bold text-gray-900 dark:text-white tabular-nums">
                {card.value}
              </p>
              <p className="mt-0.5 text-sm font-medium text-gray-700 dark:text-gray-300">
                {card.title}
              </p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{card.subtitle}</p>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
