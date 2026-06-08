import type { Metadata } from 'next';
import { DashboardLayoutClient } from '@/components/dashboard/DashboardLayoutClient';

export const metadata: Metadata = {
  title: {
    default: 'Dashboard',
    template: '%s | Dashboard | StateWise',
  },
  description: 'Analytics dashboard for Indian states and districts data.',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayoutClient>{children}</DashboardLayoutClient>;
}
