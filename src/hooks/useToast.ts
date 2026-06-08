'use client';

import { useState, useCallback } from 'react';
import type { Toast, ToastVariant } from '@/types';
import { generateId } from '@/lib/utils';

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback(
    (
      title: string,
      options?: {
        description?: string;
        variant?: ToastVariant;
        duration?: number;
      }
    ) => {
      const id = generateId();
      const toast: Toast = {
        id,
        title,
        description: options?.description,
        variant: options?.variant ?? 'default',
        duration: options?.duration ?? 4000,
      };

      setToasts((prev) => [...prev, toast]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, toast.duration);

      return id;
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = {
    success: (title: string, description?: string) =>
      addToast(title, { description, variant: 'success' }),
    error: (title: string, description?: string) =>
      addToast(title, { description, variant: 'error' }),
    warning: (title: string, description?: string) =>
      addToast(title, { description, variant: 'warning' }),
    info: (title: string, description?: string) =>
      addToast(title, { description, variant: 'default' }),
  };

  return { toasts, toast, removeToast };
}
