import React from 'react';
import { motion } from 'framer-motion';
import { WHY_US_PILLARS } from '@/src/data/salonData';
import { SectionHeading } from '@/src/components/ui/section-heading';

const STUDIO_METRICS = [
  { value: '10+', label: 'Years Founder Artistry' },
  { value: '59', label: 'Curated Services' },
  { value: '02', label: 'Dedicated Unisex Suites' },
  { value: '12 hrs', label: 'Open Daily · 9 to 9' },
];

/**
 * Rich deep merlot burgundy section featuring architectural metrics
 * and seven promises with velvet-wine hover sweeps and bold sans-serif rhythm.
 */
export function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="surface-grain relative border-t border-[#C9A46B]/18 bg-[#2B1018] py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-6 md:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            title="Seven promises."
            script="Why choose us"
          />
          <p className="max-w-sm font-sans text-[15px] leading-[1.8] text-[#C4B3AE]">
            Every treatment, mirror, and moment inside Madhuram Studio is
            built around calm precision rather than volume.
          </p>
        </div>

        {/* Grounded Architectural Stats Strip */}
        <div className="mt-14 grid grid-cols-2 gap-8 border-y border-[#C9A46B]/28 py-9 lg:grid-cols-4">
          {STUDIO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.62,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group transition-transform duration-300 hover:-translate-y-0.5"
            >
              <p className="font-display text-4xl font-normal tracking-[0.01em] text-[#E7D2AE] tabular-nums transition-colors group-hover:text-[#F5EFE8] sm:text-5xl">
                {metric.value}
              </p>
              <p className="mt-2 font-brand text-[10px] font-medium tracking-[0.24em] text-[#C8B8B3] uppercase">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Seven Numbered Promises with velvet claret hover wash & hairline draw */}
        <div className="mt-6">
          {WHY_US_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: Math.min(idx * 0.04, 0.24),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative grid grid-cols-1 items-baseline gap-4 overflow-hidden border-b border-[#F5EFE8]/12 py-6 transition-all duration-400 hover:bg-[#3C1622]/65 hover:px-6 hover:-mx-6 md:grid-cols-12 md:gap-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-[#C9A46B] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <span className="font-serif text-lg font-normal italic text-[#D4AA58] tabular-nums transition-colors group-hover:text-[#ECC878] md:col-span-1">
                {pillar.number}.
              </span>
              <h3 className="font-display text-[25px] font-medium leading-[1.15] tracking-[-0.005em] text-[#F6F2ED] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#ECC878] sm:text-[27px] md:col-span-4">
                {pillar.title}
              </h3>
              <p className="font-sans text-[14px] font-light leading-[1.82] tracking-[0.01em] text-[#C8B8B3] transition-colors group-hover:text-[#EFE6DE] md:col-span-5">
                {pillar.description}
              </p>
              <span className="font-brand text-[9.5px] font-medium tracking-[0.22em] text-[#D4AA58] uppercase md:col-span-2 md:text-right">
                {pillar.detail}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
