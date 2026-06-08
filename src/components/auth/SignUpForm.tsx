'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuthLayout } from './AuthLayout';
import { PasswordInput } from './PasswordInput';
import { PasswordStrength } from './PasswordStrength';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/hooks/useAuth';
import { useToastContext } from '@/components/providers/ToastProvider';
import { signUpSchema, type SignUpFormValues } from '@/lib/validations';
import { ROUTES } from '@/constants';

export function SignUpForm() {
  const router = useRouter();
  const { signUp, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToastContext();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    mode: 'onChange',
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const passwordValue = watch('password');
  const confirmValue = watch('confirmPassword');

  useEffect(() => {
    if (isAuthenticated) {
      router.replace(ROUTES.DASHBOARD);
    }
  }, [isAuthenticated, router]);

  const onSubmit = async (data: SignUpFormValues) => {
    try {
      await signUp(data.name, data.email, data.password);
      toast.success(
        'Account created!',
        `Welcome to StateWise, ${data.name.split(' ')[0]}!`
      );
      router.push(ROUTES.DASHBOARD);
    } catch {
      toast.error('Sign up failed', 'Something went wrong. Please try again.');
    }
  };

  const loading = isSubmitting || isLoading;

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start exploring India's geographic data for free"
      alternateText="Already have an account?"
      alternateLink={ROUTES.SIGN_IN}
      alternateLinkLabel="Sign in"
    >
      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-4"
        aria-label="Sign up form"
      >
        {/* Name */}
        <Input
          label="Full name"
          type="text"
          placeholder="John Doe"
          leftIcon={<User className="h-4 w-4" aria-hidden="true" />}
          error={errors.name?.message}
          autoComplete="name"
          required
          {...register('name')}
        />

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
          <div className="mb-1.5">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Password <span className="text-red-500" aria-hidden="true">*</span>
            </label>
          </div>
          <PasswordInput
            id="password"
            placeholder="Create a strong password"
            error={errors.password?.message}
            autoComplete="new-password"
            required
            value={passwordValue}
            {...register('password')}
          />
          <PasswordStrength password={passwordValue} />
        </div>

        {/* Confirm Password */}
        <PasswordInput
          label="Confirm password"
          id="confirmPassword"
          placeholder="Repeat your password"
          error={errors.confirmPassword?.message}
          autoComplete="new-password"
          required
          value={confirmValue}
          {...register('confirmPassword')}
        />

        {/* Submit */}
        <Button
          type="submit"
          variant="gradient"
          size="lg"
          className="w-full mt-2"
          loading={loading}
          aria-label={loading ? 'Creating account...' : 'Create account'}
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </Button>

        <p className="text-center text-xs text-gray-400 dark:text-gray-600">
          By signing up, you agree to our{' '}
          <a href="#" className="hover:underline text-gray-500 dark:text-gray-500">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="hover:underline text-gray-500 dark:text-gray-500">
            Privacy Policy
          </a>
        </p>
      </motion.form>
    </AuthLayout>
  );
}
