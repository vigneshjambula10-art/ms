import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { ServiceItem } from '@/src/lib/booking';
import { Header } from '@/src/components/sections/Header';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { MarqueeRibbon } from '@/src/components/ui/marquee-ribbon';
import { AboutSection } from '@/src/components/sections/AboutSection';
import { WhyUsSection } from '@/src/components/sections/WhyUsSection';
import { ServicesSection } from '@/src/components/sections/ServicesSection';
import { AmbienceSection } from '@/src/components/sections/AmbienceSection';
import { FounderSection } from '@/src/components/sections/FounderSection';
import { TestimonialsSection } from '@/src/components/sections/TestimonialsSection';
import { BookingSection } from '@/src/components/booking/BookingSection';
import { Footer } from '@/src/components/sections/Footer';
import { FloatingWhatsApp } from '@/src/components/ui/floating-whatsapp';
import { IntroCurtain } from '@/src/components/ui/intro-curtain';
import { CustomCursor } from '@/src/components/ui/custom-cursor';

export default function App() {
  const [preselectedService, setPreselectedService] =
    useState<ServiceItem | null>(null);

  const handleSelectService = (service: ServiceItem) => {
    setPreselectedService(service);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#120609] text-[#F5EFE8]">
        <IntroCurtain />
        <CustomCursor />
        <Header />
        <main>
          <HeroSection />
          <MarqueeRibbon />
          <AboutSection />
          <WhyUsSection />
          <ServicesSection onSelectService={handleSelectService} />
          <AmbienceSection />
          <FounderSection />
          <TestimonialsSection />
          <BookingSection preselectedService={preselectedService} />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
