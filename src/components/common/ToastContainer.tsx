'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Toast } from '@/types';

interface ToastItemProps {
  toast: Toast;
  onRemove: (id: string) => void;
}

function ToastItem({ toast, onRemove }: ToastItemProps) {
  const icons = {
    success: <CheckCircle className="h-5 w-5 text-green-500" aria-hidden="true" />,
    error: <XCircle className="h-5 w-5 text-red-500" aria-hidden="true" />,
    warning: <AlertTriangle className="h-5 w-5 text-yellow-500" aria-hidden="true" />,
    default: <Info className="h-5 w-5 text-blue-500" aria-hidden="true" />,
  };

  const styles = {
    success: 'border-green-200 dark:border-green-800 bg-white dark:bg-gray-900',
    error: 'border-red-200 dark:border-red-800 bg-white dark:bg-gray-900',
    warning: 'border-yellow-200 dark:border-yellow-800 bg-white dark:bg-gray-900',
    default: 'border-blue-200 dark:border-blue-800 bg-white dark:bg-gray-900',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, y: -10 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      role="alert"
      aria-live="polite"
      className={cn(
        'flex w-full max-w-sm items-start gap-3 rounded-xl border p-4 shadow-lg shadow-black/5',
        styles[toast.variant]
      )}
    >
      <div className="mt-0.5 shrink-0">{icons[toast.variant]}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{toast.title}</p>
        {toast.description && (
          <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">{toast.description}</p>
        )}
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        className="shrink-0 rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </motion.div>
  );
}

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div
      className="fixed right-4 top-4 z-[9999] flex flex-col gap-2"
      aria-label="Notifications"
      role="region"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
        ))}
      </AnimatePresence>
    </div>
  );
}
