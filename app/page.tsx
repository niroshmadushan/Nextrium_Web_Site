'use client';

import { useEffect } from 'react';
import FullPageSlider from '@/components/FullPageSlider';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ResultsSection from '@/components/sections/ResultsSection';
import ProcessSection from '@/components/sections/ProcessSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import IndustriesSection from '@/components/sections/IndustriesSection';
import CTASection from '@/components/sections/CTASection';

export default function Home() {
  // Hide footer on slider pages
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (footer) {
      (footer as HTMLElement).style.display = 'none';
    }
    return () => {
      const footer = document.querySelector('footer');
      if (footer) {
        (footer as HTMLElement).style.display = '';
      }
    };
  }, []);

  const sections = [
    {
      id: 'hero',
      content: <HeroSection />,
    },
    {
      id: 'services',
      content: <ServicesSection />,
    },
    {
      id: 'results',
      content: <ResultsSection />,
    },
    {
      id: 'process',
      content: <ProcessSection />,
    },
    {
      id: 'testimonials',
      content: <TestimonialsSection />,
    },
    {
      id: 'industries',
      content: <IndustriesSection />,
    },
    {
      id: 'cta',
      content: <CTASection />,
    },
  ];

  return <FullPageSlider sections={sections} />;
}

