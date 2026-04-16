'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import HeroSection from '@/components/HeroSection';
import WhatIsSection from '@/components/WhatIsSection';
import FeaturesSection from '@/components/FeaturesSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import RisksSection from '@/components/RisksSection';
import CostSection from '@/components/CostSection';
export default function Home() {
  const { tx } = useLanguage();

  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <RisksSection />
      <CostSection />

    </main>
  );
}
