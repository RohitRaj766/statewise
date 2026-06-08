'use client';

import { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { Input, type InputProps } from '@/components/common/Input';

interface PasswordInputProps extends Omit<InputProps, 'type' | 'rightElement' | 'leftIcon'> {
  showStrength?: boolean;
  value?: string;
}

export function PasswordInput({
  showStrength = false,
  value = '',
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="w-full">
      <Input
        type={visible ? 'text' : 'password'}
        leftIcon={<Lock className="h-4 w-4" aria-hidden="true" />}
        rightElement={
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            aria-label={visible ? 'Hide password' : 'Show password'}
            tabIndex={0}
          >
            {visible ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        }
        value={value}
        {...props}
      />
    </div>
  );
}
