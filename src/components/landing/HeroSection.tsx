'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { ROUTES } from '@/constants';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

// Floating stat card
function StatCard({
  value,
  label,
  delay,
  className,
}: {
  value: string;
  label: string;
  delay: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: 'backOut' }}
      className={`absolute rounded-xl border border-white/20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md p-3 shadow-lg ${className}`}
    >
      <div className="text-lg font-bold text-gray-900 dark:text-white">{value}</div>
      <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
    </motion.div>
  );
}

export function HeroSection() {
  const { scrollY } = useScroll();
  // Fade out the scroll indicator between 0–120px of scroll
  const scrollIndicatorOpacity = useTransform(scrollY, [0, 120], [1, 0]);

  return (
    <section
      className="relative min-h-screen sm:min-h-10vh overflow-hidden bg-white dark:bg-gray-950 pt-16"
      aria-label="Hero section"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-dot opacity-50 sm:min-h-10vh" aria-hidden="true" />
      <div
        className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-blue-400/10 dark:bg-blue-600/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-violet-400/10 dark:bg-violet-600/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-100vh lg:grid-cols-2 gap-12 items-center py-16">
          {/* Left: Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start gap-6"
          >
            {/* Announcement badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50 px-4 py-1.5 text-sm font-medium text-blue-700 dark:text-blue-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                India&apos;s Most Complete State Analytics
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl"
            >
              Explore Every{' '}
              <span className="text-gradient-blue">State & District</span>
              {' '}of India
            </motion.h1>

            {/* Supporting text */}
            <motion.p
              variants={itemVariants}
              className="max-w-lg text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
            >
              A professional analytics dashboard with real-time data on all 36 states and union
              territories, 766+ districts, comprehensive search, and powerful filtering.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <Link href={ROUTES.SIGN_UP}>
                <Button variant="gradient" size="lg" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
                  Get Started Free
                </Button>
              </Link>
              <a href="#features">
                <Button variant="outline" size="lg" leftIcon={<Play className="h-4 w-4" aria-hidden="true" />}>
                  See Features
                </Button>
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400"
            >
              <div className="flex -space-x-2" aria-hidden="true">
                {['🧑', '👩', '🧔', '👨', '🙍'].map((emoji, i) => (
                  <div
                    key={i}
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white dark:border-gray-950 bg-gradient-to-br from-blue-100 to-violet-100 dark:from-blue-900 dark:to-violet-900 text-xs"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <span>
                <strong className="text-gray-900 dark:text-white">2,000+</strong> researchers &
                analysts trust StateWise
              </span>
            </motion.div>
          </motion.div>

          {/* Right: Dashboard Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Dashboard mockup */}
            <div className="relative w-full max-w-lg">
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl shadow-gray-900/10 dark:shadow-black/30 overflow-hidden">
                {/* Browser bar */}
                <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 px-4 py-3 bg-gray-50 dark:bg-gray-950">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="mx-auto h-5 w-48 rounded-md bg-gray-200 dark:bg-gray-800" />
                </div>

                {/* Dashboard content preview */}
                <div className="p-4 space-y-3">
                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { v: '36', l: 'States', c: 'bg-blue-500' },
                      { v: '766+', l: 'Districts', c: 'bg-violet-500' },
                      { v: '99.9%', l: 'Uptime', c: 'bg-green-500' },
                    ].map(({ v, l, c }) => (
                      <div key={l} className="rounded-lg border border-gray-100 dark:border-gray-800 p-2.5 bg-gray-50 dark:bg-gray-800/50">
                        <div className={`mb-1 h-1 w-6 rounded-full ${c}`} />
                        <div className="text-base font-bold text-gray-900 dark:text-white">{v}</div>
                        <div className="text-xs text-gray-500">{l}</div>
                      </div>
                    ))}
                  </div>

                  {/* Table preview */}
                  <div className="rounded-lg border border-gray-100 dark:border-gray-800 overflow-hidden">
                    <div className="bg-gray-50 dark:bg-gray-800/50 px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide flex justify-between">
                      <span>State Name</span>
                      <span>Districts</span>
                    </div>
                    {[
                      ['Maharashtra', '36', 'bg-blue-500'],
                      ['Uttar Pradesh', '75', 'bg-violet-500'],
                      ['Bihar', '38', 'bg-green-500'],
                      ['Rajasthan', '50', 'bg-orange-500'],
                      ['Madhya Pradesh', '55', 'bg-red-500'],
                    ].map(([state, count, color]) => (
                      <div
                        key={state}
                        className="flex items-center justify-between px-3 py-2 border-t border-gray-100 dark:border-gray-800"
                      >
                        <div className="flex items-center gap-2">
                          <div className={`h-1.5 w-1.5 rounded-full ${color}`} aria-hidden="true" />
                          <span className="text-xs text-gray-700 dark:text-gray-300">{state}</span>
                        </div>
                        <span className="text-xs font-semibold text-gray-900 dark:text-white">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <StatCard
                value="36"
                label="States & UTs"
                delay={0.8}
                className="-left-8 top-8"
              />
              <StatCard
                value="766+"
                label="Districts"
                delay={1.0}
                className="-right-6 bottom-12"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5, ease: 'backOut' }}
                className="absolute -top-4 right-8 rounded-xl border border-green-200/50 dark:border-green-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-gray-900 dark:text-white">Live Data</div>
                    <div className="text-xs text-green-600 dark:text-green-400">● Active</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative blob */}
            <div
              className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-blue-100 to-violet-100 dark:from-blue-950/50 dark:to-violet-950/50 blur-3xl opacity-60"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — fades out as user scrolls */}
      <motion.div
        style={{ opacity: scrollIndicatorOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 pointer-events-none"
        aria-hidden="true"
      >
        <span className="text-xs text-gray-400 dark:text-gray-600">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-1.5 w-1.5 rounded-full bg-gray-400 dark:bg-gray-600"
        />
      </motion.div>
    </section>
  );
}
