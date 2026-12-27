import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { PopularService } from '@/src/data/salonData';
import { cn } from '@/src/lib/utils';

interface PopularServiceCardProps {
  item: PopularService;
  index: number;
  onSelect: (popularId: string) => void;
}

/**
 * Dramatic dark-burgundy hover showcase card for the 6 Popular Signature Services:
 * - Opens via GPU-composited cinema shutter reveal
 * - Rests in rich wine-tinted chiaroscuro with visible subject rim light
 * - On hover: expanding antique-gold corner brackets, cursor-tracking champagne
 *   spotlight, diagonal sheen beam, radiant HD color bloom, and lifted bold sans typography.
 */
export function PopularServiceCard({
  item,
  index,
  onSelect,
}: PopularServiceCardProps) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, active: false });
  const isStaggered = index % 2 === 1;

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30, clipPath: 'inset(8% 0 0 0)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.85,
        delay: (index % 2) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn('group relative', isStaggered ? 'md:mt-16' : '')}
    >
      <div className="frame-corners relative border border-[#C9A46B]/28 bg-[#18080D] p-2.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:border-[#C9A46B]/85 group-hover:shadow-[0_34px_90px_rgba(0,0,0,0.62)] sm:p-3">
        <button
          type="button"
          onClick={() => onSelect(item.id)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-label={`Book popular service ${item.name}`}
          className="relative block aspect-[4/3] w-full overflow-hidden bg-[#120609] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A46B]"
        >
          <img
            src={item.image}
            alt={`${item.name} — popular signature service at Madhuram Studio`}
            loading={index < 2 ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            style={{
              objectPosition: item.objectPosition ?? 'center center',
            }}
            className="h-full w-full object-cover brightness-[0.72] contrast-[1.14] grayscale-[32%] transition-[transform,filter] duration-850 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.09] group-hover:brightness-[1.06] group-hover:contrast-[1.08] group-hover:grayscale-0"
          />

          {/* Moody dark-burgundy resting veil melting away smoothly on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120609]/84 via-[#2B1018]/28 to-[#120609]/26 opacity-90 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-18"
          />

          {/* Protective bottom scrim ensuring razor-crisp contrast over bright zari/highlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-[#120609]/96 via-[#120609]/68 to-transparent"
          />

          {/* Cursor-tracking warm champagne spotlight */}
          <div
            aria-hidden="true"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(circle 250px at ${spotlight.x}% ${spotlight.y}%, rgba(231,210,174,0.25), transparent 72%)`,
            }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />

          {/* Diagonal champagne light beam sweep on hover */}
          <div
            aria-hidden="true"
            className="hover-gold-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#E7D2AE]/26 to-transparent opacity-0 group-hover:opacity-100"
          />

          {/* Index numeral & category */}
          <span
            aria-hidden="true"
            className="absolute top-4 left-5 font-serif text-xl font-normal italic tracking-[0.04em] text-[#D4AA58] tabular-nums transition-all duration-400 group-hover:translate-x-0.5 group-hover:text-[#ECC878]"
          >
            {item.number}.
          </span>
          <span className="absolute top-5 right-5 font-brand text-[9.5px] font-medium tracking-[0.26em] text-[#E7D2AE]/88 uppercase transition-colors duration-400 group-hover:text-[#F6F2ED]">
            {item.category}
          </span>

          {/* Editorial serif title, airy description, and refined booking link */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <h3 className="font-display text-[30px] font-medium leading-[1.08] tracking-[0.005em] text-[#F6F2ED] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 sm:text-[36px]">
              {item.name}
            </h3>
            <p className="mt-1.5 max-w-md font-sans text-[13px] font-light leading-[1.7] tracking-[0.01em] text-[#E3D7D2]/92 transition-colors duration-400 group-hover:text-[#F5EFE8] sm:text-sm">
              {item.description}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 border-b border-transparent pb-0.5 font-brand text-[9.5px] font-medium tracking-[0.26em] text-[#D4AA58] uppercase transition-all duration-400 group-hover:translate-x-1 group-hover:border-[#E7D2AE]/85 group-hover:text-[#E7D2AE]">
              <span>Book This Service</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </div>
          </div>
        </button>
      </div>
    </motion.article>
  );
}
