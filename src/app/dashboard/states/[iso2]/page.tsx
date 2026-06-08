import type { Metadata } from 'next';
import { StateDetailClient } from '@/components/dashboard/StateDetailClient';

interface Props {
  params: Promise<{ iso2: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { iso2 } = await params;
  return {
    title: `${iso2.toUpperCase()} — State Detail`,
  };
}

export default async function StateDetailPage({ params }: Props) {
  const { iso2 } = await params;
  return <StateDetailClient stateIso2={iso2.toUpperCase()} />;
}
