import React from 'react';
import { HeroSection } from '@/components/sections/hero';
import { FeaturesSection } from '@/components/sections/features';
import { AboutSection } from '@/components/sections/about';
import { ServicesGridSection } from '@/components/sections/services-grid';
import { ProjectsCarouselSection } from '@/components/sections/projects-carousel';
import { StatsCounterSection } from '@/components/sections/stats-counter';
import { ContactSection } from '@/components/sections/contact-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesGridSection />
      <FeaturesSection />
      <ProjectsCarouselSection />
      <StatsCounterSection />
      <ContactSection />
    </>
  );
}
