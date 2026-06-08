import type { Metadata } from 'next';
import { SignInForm } from '@/components/auth/SignInForm';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your StateWise account to access the analytics dashboard.',
};

export default function SignInPage() {
  return <SignInForm />;
}
