import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/src/components/ui/section-heading';
import { BotanicalAccent } from '@/src/components/ui/botanical-accent';

const ABOUT_FACTS = [
  {
    number: '01',
    title: 'Personalised Beauty Philosophy',
    text: 'Every appointment begins with an unhurried consultation tailored to your hair texture, skin comfort, outfit tone, and occasion.',
  },
  {
    number: '02',
    title: 'Luxury Unisex Sanctuary',
    text: 'Thoughtfully crafted suites serving both women and men with equal poise, privacy, and attentive hospitality from arrival to finish.',
  },
  {
    number: '03',
    title: 'Decade of Bridal Mastery',
    text: 'Guided directly by founder Pravalika Vemula with 10+ years of HD, airbrush, and traditional South Indian bridal makeup artistry.',
  },
  {
    number: '04',
    title: 'Hair, Skin & Ritual Care',
    text: 'Curated treatments spanning Hair Botox, Keratin, Hydra Facials, body polishing, manicure, pedicure, and restorative massage.',
  },
];

/**
 * Classic royal burgundy About section with sweeping botanical accent,
 * bold Outfit sans-serif typography, and interactive hover illumination cards.
 */
export function AboutSection() {
  const renderFact = (fact: (typeof ABOUT_FACTS)[number], delay: number) => (
    <motion.article
      key={fact.number}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex items-start gap-6 border-t border-[#C9A46B]/22 pt-7 transition-all duration-400 hover:border-[#E7D2AE] sm:gap-8"
    >
      {/* Animated hairline top sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[-1px] left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E7D2AE] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />
      <span className="shrink-0 pt-0.5 font-serif text-xl font-normal italic tracking-[0.04em] text-[#D4AA58] tabular-nums transition-colors duration-300 group-hover:text-[#ECC878]">
        {fact.number}.
      </span>
      <div className="transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
        <h3 className="font-display text-[26px] font-medium leading-[1.15] tracking-[-0.005em] text-[#F6F2ED] transition-colors duration-300 group-hover:text-[#ECC878] sm:text-[30px]">
          {fact.title}
        </h3>
        <p className="mt-2.5 font-sans text-[15px] font-light leading-[1.82] tracking-[0.01em] text-[#C8B8B3]">
          {fact.text}
        </p>
      </div>
    </motion.article>
  );

  return (
    <section
      id="about"
      className="surface-grain relative overflow-hidden border-t border-[#C9A46B]/18 bg-[#1D0A10] py-24 md:py-32 lg:py-36"
    >
      {/* Subtle champagne botanical blossom sweeping from top-right */}
      <BotanicalAccent
        variant="blossom"
        className="pointer-events-none absolute -top-12 right-0 z-0 hidden w-[440px] -scale-x-100 opacity-60 lg:block xl:-top-16 xl:right-8 xl:w-[520px]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 md:px-10 lg:px-12">
        <SectionHeading
          title="More than a salon."
          script="About Madhuram Studio"
          description="Madhuram Studio blends serene architecture, professional beauty treatments, and genuine attention to detail inside a refined Mukarampur destination."
        />

        {/* Staggered 2-column numbered grid with animated top hairline draws */}
        <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2 lg:mt-20 lg:gap-x-24">
          <div className="space-y-12 md:space-y-16">
            {ABOUT_FACTS.slice(0, 2).map((fact, idx) =>
              renderFact(fact, idx * 0.09)
            )}
          </div>
          <div className="space-y-12 md:mt-20 md:space-y-16">
            {ABOUT_FACTS.slice(2, 4).map((fact, idx) =>
              renderFact(fact, idx * 0.09 + 0.12)
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
