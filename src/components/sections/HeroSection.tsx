import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, MEDIA_ASSETS } from '@/src/data/salonData';
import { BotanicalAccent } from '@/src/components/ui/botanical-accent';

/**
 * Classic Imperial Dark Burgundy Hero × Bold Architectural Sans-Serif:
 * - Rich velvety wine-burgundy gradient canvas with fine grain
 * - Heavy bold Outfit sans-serif headline rising cleanly from baseline masks
 * - Gallery-framed ultra-HD bridal chiaroscuro portrait with shutter wipe reveal,
 *   expanding antique-gold corner marks, and subtle scroll parallax.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '11%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.07]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="surface-grain relative flex min-h-svh w-full items-center overflow-hidden bg-[#120609] pt-24 pb-16 lg:pt-24 lg:pb-16"
    >
      {/* Classic warm velvet burgundy radial glow emerging behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_44%,rgba(86,28,46,0.58)_0%,rgba(43,16,24,0.68)_38%,#120609_84%)]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Bold Sans-Serif Column */}
          <div className="relative lg:col-span-6 lg:pr-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 font-brand text-[11px] font-medium tracking-[0.32em] text-[#D4AA58] uppercase"
            >
              {BRAND_INFO.descriptor}
            </motion.p>

            <h1 className="font-display text-[clamp(3.1rem,5.7vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.012em] text-[#F6F2ED]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="block sm:whitespace-nowrap"
                >
                  Beauty is an art.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.78, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Experience the
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.78, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-normal italic text-[#ECC878]"
                >
                  extraordinary.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-md font-sans text-[15px] font-light leading-[1.85] tracking-[0.015em] text-[#C8B8B3] sm:text-base"
            >
              Where expert artistry meets personalised beauty. Discover a
              premium unisex destination for hair, skin, bridal makeup, and
              grooming in Mukarampur.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <a
                href="#booking"
                className="btn-sheen group inline-flex min-h-12 items-center gap-3 bg-[#C9A46B] px-7 py-3.5 font-brand text-[10px] font-medium tracking-[0.26em] text-[#120609] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5EFE8]"
              >
                <span className="relative z-10">BOOK YOUR SLOT</span>
                <ArrowRight
                  className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </a>

              <a
                href="#services"
                className="group relative inline-flex min-h-12 items-center px-1 py-2 font-brand text-[10px] font-medium tracking-[0.26em] text-[#F5EFE8] uppercase transition-colors duration-300 hover:text-[#E7D2AE]"
              >
                <span>EXPLORE OUR WORLD</span>
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-1.5 left-0 h-px origin-left scale-x-100 bg-[#C9A46B]/65 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-105 group-hover:bg-[#E7D2AE]"
                />
              </a>
            </motion.div>

            {/* Subtle champagne botanical leaf engraving beneath copy */}
            <div className="mt-8 hidden sm:flex sm:items-center sm:justify-between">
              <BotanicalAccent
                variant="leaf"
                className="w-48 -rotate-6 opacity-80 lg:w-56"
              />
              <span className="pr-8 font-sans text-[11px] font-medium tracking-[0.22em] text-[#A18D88] uppercase">
                {BRAND_INFO.hours}
              </span>
            </div>
          </div>

          {/* Right Framed Portrait Column — Shutter Wipe Reveal + Corner Brackets */}
          <div className="relative mx-auto w-full max-w-[440px] lg:col-span-6 lg:ml-auto lg:mr-0 lg:max-w-[485px]">
            <BotanicalAccent
              variant="branch"
              className="absolute -top-24 -left-32 z-0 hidden w-72 -rotate-12 opacity-85 lg:block xl:-top-28 xl:-left-36 xl:w-80"
            />

            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(10% 0 0 0)', scale: 1.04 }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)', scale: 1 }}
              transition={{ duration: 0.95, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="group frame-corners relative z-10 border border-[#C9A46B]/68 bg-[#18080D]/40 p-3 shadow-[0_40px_110px_rgba(0,0,0,0.72)] transition-all duration-500 hover:border-[#E7D2AE] sm:p-4"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#120609]">
                <motion.img
                  src={MEDIA_ASSETS.bridalMakeup}
                  alt="Ultra-HD dark cinematic bridal makeup artistry at Madhuram Studio"
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  style={{ y: imageY, scale: imageScale }}
                  className="h-full w-full object-cover object-[center_22%] brightness-[0.94] contrast-[1.08] transition-[filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:brightness-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120609]/94 via-[#120609]/24 to-[#120609]/14 transition-opacity duration-700 group-hover:opacity-82"
                />
                {/* Diagonal champagne sheen gliding across hero lens on hover */}
                <div
                  aria-hidden="true"
                  className="hover-gold-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#E7D2AE]/20 to-transparent opacity-0 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                  <div>
                    <p className="font-brand text-[10px] font-medium tracking-[0.3em] text-[#C9A46B] uppercase">
                      Madhuram Studio
                    </p>
                    <p className="mt-1 font-display text-[28px] font-normal italic tracking-[0.01em] text-[#F5EFE8]">
                      Bridal &amp; Luxury Salon
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Quiet animated vertical scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-sans text-[10px] font-semibold tracking-[0.3em] text-[#C9A46B]/80 uppercase transition-colors hover:text-[#F5EFE8] lg:flex"
      >
        <span>Scroll</span>
        <span className="relative block h-8 w-px overflow-hidden bg-[#C9A46B]/28">
          <motion.span
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#E7D2AE]"
          />
        </span>
      </a>
    </section>
  );
}
