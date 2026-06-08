'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuthLayout } from './AuthLayout';
import { PasswordInput } from './PasswordInput';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/hooks/useAuth';
import { useToastContext } from '@/components/providers/ToastProvider';
import { signInSchema, type SignInFormValues } from '@/lib/validations';
import { ROUTES } from '@/constants';

export function SignInForm() {
  const router = useRouter();
  const { signIn, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToastContext();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '', rememberMe: false as boolean },
  });

  const passwordValue = watch('password');

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.replace(ROUTES.DASHBOARD);
    }
  }, [isAuthenticated, router]);

  const onSubmit = async (data: SignInFormValues) => {
    try {
      await signIn(data.email, data.password, data.rememberMe);
      toast.success('Welcome back!', 'You have been signed in successfully.');
      router.push(ROUTES.DASHBOARD);
    } catch {
      toast.error('Sign in failed', 'Please check your credentials and try again.');
    }
  };

  const loading = isSubmitting || isLoading;

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your StateWise account"
      alternateText="Don't have an account?"
      alternateLink={ROUTES.SIGN_UP}
      alternateLinkLabel="Create one free"
    >
      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-4"
        aria-label="Sign in form"
      >
        {/* Email */}
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
          error={errors.email?.message}
          autoComplete="email"
          required
          {...register('email')}
        />

        {/* Password */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Password <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <a
              href="#"
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline focus:outline-none focus-visible:underline"
            >
              Forgot password?
            </a>
          </div>
          <PasswordInput
            id="password"
            placeholder="Enter your password"
            error={errors.password?.message}
            autoComplete="current-password"
            required
            value={passwordValue}
            {...register('password')}
          />
        </div>

        {/* Remember me */}
        <div className="flex items-center gap-2.5">
          <input
            id="rememberMe"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer"
            {...register('rememberMe')}
          />
          <label
            htmlFor="rememberMe"
            className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none"
          >
            Keep me signed in
          </label>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="gradient"
          size="lg"
          className="w-full"
          loading={loading}
          aria-label={loading ? 'Signing in...' : 'Sign in'}
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>

        {/* Demo hint */}
        <p className="text-center text-xs text-gray-400 dark:text-gray-600">
          Demo: any email + 8+ character password
        </p>
      </motion.form>
    </AuthLayout>
  );
}
