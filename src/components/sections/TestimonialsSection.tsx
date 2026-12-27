import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '@/src/data/salonData';
import { SectionHeading } from '@/src/components/ui/section-heading';

/**
 * Staggered 2-column dark burgundy Testimonials section featuring clean
 * bold geometric sans-serif typography and subtle animated hairline hovers.
 */
export function TestimonialsSection() {
  const leftColumn = TESTIMONIALS.slice(0, 2);
  const rightColumn = TESTIMONIALS.slice(2, 4);

  const renderQuote = (item: (typeof TESTIMONIALS)[number], idx: number) => (
    <motion.blockquote
      key={item.id}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.72,
        delay: (idx % 2) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative border-t border-[#C9A46B]/22 pt-8 transition-colors duration-400 hover:border-[#E7D2AE]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E7D2AE] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none mb-2 block font-serif text-6xl font-light italic leading-none text-[#D4AA58]/55 select-none transition-colors duration-300 group-hover:text-[#ECC878]"
      >
        “
      </span>

      <p className="relative z-10 font-serif text-2xl font-normal italic leading-[1.48] tracking-[0.005em] text-[#F6F2ED]/92 sm:text-[27px]">
        {item.quote}
      </p>

      <footer className="relative z-10 mt-7">
        <cite className="block not-italic font-brand text-xs font-medium tracking-[0.24em] text-[#F6F2ED] uppercase">
          {item.name}
        </cite>
        <p className="mt-1.5 font-serif text-base italic text-[#D4AA58]">
          {item.service}
        </p>
        <p className="mt-0.5 font-sans text-xs font-light tracking-[0.04em] text-[#A5928D]">
          {item.context}
        </p>
      </footer>
    </motion.blockquote>
  );

  return (
    <section
      id="testimonials"
      className="surface-grain relative border-t border-[#C9A46B]/18 bg-[#1D0A10] py-24 md:py-32 lg:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-6 md:px-10 lg:px-12">
        <SectionHeading
          title="Who we've styled."
          script="Testimonials"
        />

        {/* Staggered 2-column layout */}
        <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-14 md:grid-cols-2 lg:mt-20 lg:gap-x-24">
          <div className="space-y-16">
            {leftColumn.map((item, idx) => renderQuote(item, idx))}
          </div>
          <div className="space-y-16 md:mt-16">
            {rightColumn.map((item, idx) => renderQuote(item, idx + 2))}
          </div>
        </div>
      </div>
    </section>
  );
}
