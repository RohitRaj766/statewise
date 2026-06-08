import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { AboutSection } from '@/components/landing/AboutSection';
import { GoToTop } from '@/components/common/GoToTop';

export const metadata: Metadata = {
  title: 'StateWise – India State & District Analytics',
  description:
    'Explore comprehensive data on all 36 Indian states and union territories with 766+ districts. Professional analytics dashboard with real-time data.',
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
      </main>
      <Footer />
      <GoToTop />
    </>
  );
}
