'use client';

import { motion } from 'framer-motion';
import {
  MapPin,
  Building2,
  BarChart3,
  Search,
  Shield,
  Zap,
} from 'lucide-react';
import { FEATURES } from '@/constants';

const iconMap = {
  MapPin,
  Building2,
  BarChart3,
  Search,
  Shield,
  Zap,
} as const;

const colorMap = {
  blue: {
    icon: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'group-hover:border-blue-200 dark:group-hover:border-blue-800',
    glow: 'group-hover:shadow-blue-500/10',
  },
  purple: {
    icon: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-50 dark:bg-purple-950/30',
    border: 'group-hover:border-purple-200 dark:group-hover:border-purple-800',
    glow: 'group-hover:shadow-purple-500/10',
  },
  green: {
    icon: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-50 dark:bg-green-950/30',
    border: 'group-hover:border-green-200 dark:group-hover:border-green-800',
    glow: 'group-hover:shadow-green-500/10',
  },
  orange: {
    icon: 'text-orange-600 dark:text-orange-400',
    bg: 'bg-orange-50 dark:bg-orange-950/30',
    border: 'group-hover:border-orange-200 dark:group-hover:border-orange-800',
    glow: 'group-hover:shadow-orange-500/10',
  },
  red: {
    icon: 'text-red-600 dark:text-red-400',
    bg: 'bg-red-50 dark:bg-red-950/30',
    border: 'group-hover:border-red-200 dark:group-hover:border-red-800',
    glow: 'group-hover:shadow-red-500/10',
  },
  yellow: {
    icon: 'text-yellow-600 dark:text-yellow-400',
    bg: 'bg-yellow-50 dark:bg-yellow-950/30',
    border: 'group-hover:border-yellow-200 dark:group-hover:border-yellow-800',
    glow: 'group-hover:shadow-yellow-500/10',
  },
};

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-24 bg-gray-50/50 dark:bg-gray-950"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center rounded-full border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50 px-3 py-1 text-xs font-medium text-blue-700 dark:text-blue-400 mb-4">
            Platform Features
          </span>
          <h2
            id="features-heading"
            className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            Everything you need to explore India&apos;s geographic data
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
            Built for analysts, researchers, and developers who need reliable, fast access to
            comprehensive Indian administrative data.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
          aria-label="Platform features"
        >
          {FEATURES.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            const colors = colorMap[feature.color as keyof typeof colorMap];

            return (
              <motion.article
                key={feature.title}
                role="listitem"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={{ y: -4 }}
                className={`group relative rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 transition-all duration-300 hover:shadow-xl ${colors.glow} ${colors.border} cursor-default`}
              >
                {/* Icon */}
                <div
                  className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${colors.bg} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className={`h-6 w-6 ${colors.icon}`} aria-hidden="true" />
                </div>

                {/* Content */}
                <h3 className="mb-2 text-base font-semibold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover indicator */}
                <div
                  className={`absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-current to-transparent ${colors.icon} opacity-0 transition-opacity duration-300 group-hover:opacity-30`}
                  aria-hidden="true"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
