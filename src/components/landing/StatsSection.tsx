'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS } from '@/constants';

interface StatItemProps {
  value: string;
  suffix: string;
  label: string;
  index: number;
}

function StatItem({ value, suffix, label, index }: StatItemProps) {
  return (
    <motion.div
      role="listitem"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.45, ease: 'easeOut' }}
      className="group flex flex-col items-center gap-1 text-center px-4"
    >
      {/* Value */}
      <span className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl tabular-nums">
        {value}
        <span className="text-blue-300">{suffix}</span>
      </span>

      {/* Divider line */}
      <span
        className="mt-2 mb-2 h-0.5 w-8 rounded-full bg-white/30 transition-all duration-300 group-hover:w-14 group-hover:bg-white/60"
        aria-hidden="true"
      />

      {/* Label */}
      <span className="text-sm font-medium text-blue-100 tracking-wide uppercase">
        {label}
      </span>
    </motion.div>
  );
}

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="stats"
      ref={ref}
      aria-labelledby="stats-heading"
      className="relative overflow-hidden"
    >
      {/* Visually hidden heading for screen readers */}
      <h2 id="stats-heading" className="sr-only">
        Platform Statistics
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative rounded-2xl overflow-hidden bg-linear-to-br from-blue-600 via-blue-700 to-violet-700 p-10 sm:p-14 shadow-2xl shadow-blue-900/20"
      >
        {/* Decorative blobs */}
        <div
          className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-white/5 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-violet-400/10 blur-3xl"
          aria-hidden="true"
        />

        {/* Optional eyebrow text */}
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-blue-200 mb-8">
          By the numbers
        </p>

        {/* Stats grid */}
        <div
          className="relative grid grid-cols-2 gap-y-10 gap-x-4 md:grid-cols-4 md:divide-x md:divide-white/10"
          role="list"
          aria-label="Platform statistics"
        >
          {STATS.map((stat, i) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              index={i}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
