'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { TIMELINE } from '@/constants';
import { StatsSection } from './StatsSection';

const missionPoints = [
  'Real-time data sourced directly from government APIs',
  'Zero-compromise approach to data accuracy and reliability',
  'Built with accessibility and performance as core principles',
  'Open architecture for researchers and developers',
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-gray-950"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* ── Stats ─────────────────────────────────────────── */}
        <StatsSection />

        {/* ── About Content ─────────────────────────────────── */}
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center rounded-full border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50 px-3 py-1 text-xs font-medium text-blue-700 dark:text-blue-400 mb-4">
              Our Mission
            </span>
            <h2
              id="about-heading"
              className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
            >
              Making India&apos;s geographic data accessible to everyone
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              StateWise was born from the need for a single, reliable source for comprehensive
              Indian administrative data. We aggregate and present data from official government
              sources in a way that&apos;s fast, searchable, and developer-friendly.
            </p>

            <ul className="mt-6 space-y-3" role="list">
              {missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-green-500"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Our Journey
            </h3>

            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-4 top-2 bottom-2 w-px bg-linear-to-b from-blue-600 to-violet-600 opacity-30"
                aria-hidden="true"
              />

              <ol className="space-y-6">
                {TIMELINE.map((item, i) => (
                  <motion.li
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="relative flex gap-6 pl-10"
                  >
                    {/* Step dot */}
                    <div
                      className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-blue-600 to-violet-600 text-xs font-bold text-white shadow-md"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </div>

                    <div className="pb-2">
                      <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                        {item.year}
                      </span>
                      <h4 className="mt-0.5 text-base font-semibold text-gray-900 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
