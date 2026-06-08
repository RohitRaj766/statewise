'use client';

import { getPasswordStrength, cn } from '@/lib/utils';

interface PasswordStrengthProps {
  password: string;
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  if (!password) return null;

  const { score, label, color } = getPasswordStrength(password);
  const totalBars = 5;

  return (
    <div className="mt-2" role="region" aria-label="Password strength">
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: totalBars }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'h-1 flex-1 rounded-full transition-all duration-300',
              i < score ? color : 'bg-gray-200 dark:bg-gray-700'
            )}
          />
        ))}
      </div>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        Password strength:{' '}
        <span
          className={cn(
            'font-medium',
            score <= 1 && 'text-red-500',
            score === 2 && 'text-orange-500',
            score === 3 && 'text-yellow-500',
            score === 4 && 'text-blue-500',
            score >= 5 && 'text-green-500'
          )}
        >
          {label}
        </span>
      </p>
    </div>
  );
}
