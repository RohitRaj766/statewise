'use client';

import { useState, useEffect, useCallback } from 'react';
import { LOCAL_STORAGE_KEYS } from '@/constants';

type Theme = 'light' | 'dark' | 'system';

function applyThemeToDOM(t: Theme): 'light' | 'dark' {
  const isDark =
    t === 'dark' ||
    (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const root = document.documentElement;
  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  // Keep meta theme-color in sync
  root.setAttribute('data-theme', isDark ? 'dark' : 'light');
  return isDark ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>('system');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.THEME) as Theme | null;
    const initial: Theme = stored ?? 'system';
    setThemeState(initial);
    const resolved = applyThemeToDOM(initial);
    setResolvedTheme(resolved);

    // Watch system preference changes when theme is 'system'
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = () => {
      const current = (localStorage.getItem(LOCAL_STORAGE_KEYS.THEME) as Theme | null) ?? 'system';
      if (current === 'system') {
        const r = applyThemeToDOM('system');
        setResolvedTheme(r);
      }
    };
    mq.addEventListener('change', onSystemChange);
    return () => mq.removeEventListener('change', onSystemChange);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    localStorage.setItem(LOCAL_STORAGE_KEYS.THEME, t);
    const resolved = applyThemeToDOM(t);
    setResolvedTheme(resolved);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = resolvedTheme === 'light' ? 'dark' : 'light';
    setTheme(next);
  }, [resolvedTheme, setTheme]);

  return { theme, resolvedTheme, setTheme, toggleTheme };
}
