'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Moon, Sun, Monitor, Check } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { useToastContext } from '@/components/providers/ToastProvider';
import { Button } from '@/components/common/Button';
import { cn } from '@/lib/utils';

export function SettingsPageClient() {
  const { user, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { toast } = useToastContext();
  const [notifications, setNotifications] = useState({
    email: true,
    updates: false,
    security: true,
  });

  const themeOptions = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ] as const;

  const handleSave = () => {
    toast.success('Settings saved', 'Your preferences have been updated.');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your account preferences
        </p>
      </div>

      {/* Profile */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        aria-labelledby="profile-heading"
        className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <User className="h-4 w-4 text-gray-500" aria-hidden="true" />
          <h2 id="profile-heading" className="text-sm font-semibold text-gray-900 dark:text-white">
            Profile
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-lg font-bold text-white">
            {user?.name?.charAt(0).toUpperCase() ?? 'U'}
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{user?.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
          </div>
        </div>
      </motion.section>

      {/* Appearance */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08 }}
        aria-labelledby="appearance-heading"
        className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Sun className="h-4 w-4 text-gray-500" aria-hidden="true" />
          <h2 id="appearance-heading" className="text-sm font-semibold text-gray-900 dark:text-white">
            Appearance
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Theme selection">
          {themeOptions.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              role="radio"
              aria-checked={theme === value}
              className={cn(
                'flex flex-col items-center gap-2 rounded-lg border p-3 text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                theme === value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400'
                  : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
              {theme === value && (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </motion.section>

      {/* Notifications */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.16 }}
        aria-labelledby="notifications-heading"
        className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Bell className="h-4 w-4 text-gray-500" aria-hidden="true" />
          <h2 id="notifications-heading" className="text-sm font-semibold text-gray-900 dark:text-white">
            Notifications
          </h2>
        </div>

        <ul className="space-y-3" role="list">
          {[
            { key: 'email', label: 'Email notifications', desc: 'Receive updates via email' },
            { key: 'updates', label: 'Data updates', desc: 'Notify when new data is available' },
            { key: 'security', label: 'Security alerts', desc: 'Important account activity' },
          ].map(({ key, label, desc }) => (
            <li key={key} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
              </div>
              <button
                role="switch"
                aria-checked={notifications[key as keyof typeof notifications]}
                aria-label={label}
                onClick={() =>
                  setNotifications((prev) => ({
                    ...prev,
                    [key]: !prev[key as keyof typeof notifications],
                  }))
                }
                className={cn(
                  'relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                  notifications[key as keyof typeof notifications]
                    ? 'bg-blue-600'
                    : 'bg-gray-300 dark:bg-gray-600'
                )}
              >
                <span
                  className={cn(
                    'inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform shadow-sm',
                    notifications[key as keyof typeof notifications]
                      ? 'translate-x-4'
                      : 'translate-x-0.5'
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
      </motion.section>

      {/* Danger Zone */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.24 }}
        aria-labelledby="danger-heading"
        className="rounded-xl border border-red-200 dark:border-red-900/50 bg-white dark:bg-gray-900 p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Shield className="h-4 w-4 text-red-500" aria-hidden="true" />
          <h2 id="danger-heading" className="text-sm font-semibold text-red-600 dark:text-red-400">
            Account
          </h2>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Sign out of your account on this device.
        </p>
        <Button variant="destructive" size="sm" onClick={signOut}>
          Sign Out
        </Button>
      </motion.section>

      <Button variant="gradient" onClick={handleSave}>
        Save Changes
      </Button>
    </div>
  );
}
