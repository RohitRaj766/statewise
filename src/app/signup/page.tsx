import type { Metadata } from 'next';
import { SignUpForm } from '@/components/auth/SignUpForm';

export const metadata: Metadata = {
  title: 'Sign Up',
  description: 'Create a free StateWise account to access India state and district analytics.',
};

export default function SignUpPage() {
  return <SignUpForm />;
}
