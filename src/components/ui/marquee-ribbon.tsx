import React from 'react';

const RIBBON_ITEMS = [
  'Bridal Makeup',
  'Hair Botox',
  'Keratin',
  'Hydra Facial',
  'Nanoplastia',
  'Saree Draping',
  "Men's Grooming",
  'Crescent Spa Suite',
];

/**
 * Refined classic burgundy ticker ribbon linking Hero and About.
 * Pauses smoothly on hover with crisp bold sans-serif labels.
 */
export function MarqueeRibbon() {
  const repeated = [...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="group relative overflow-hidden border-y border-[#C9A46B]/26 bg-[#18080D] py-4 select-none"
    >
      <div className="flex w-max animate-[marquee_34s_linear_infinite] items-center gap-10 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center gap-10 font-brand text-[11px] font-medium tracking-[0.28em] text-[#E7D2AE]/88 uppercase transition-colors duration-300 group-hover:text-[#F5EFE8]"
          >
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rotate-45 border border-[#C9A46B]/75" />
          </span>
        ))}
      </div>
    </div>
  );
}
