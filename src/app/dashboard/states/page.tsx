import type { Metadata } from 'next';
import { StatesPageClient } from '@/components/dashboard/StatesPageClient';

export const metadata: Metadata = {
  title: 'States & Districts',
};

export default function StatesPage() {
  return <StatesPageClient />;
}
