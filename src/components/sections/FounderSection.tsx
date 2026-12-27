import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, MEDIA_ASSETS } from '@/src/data/salonData';
import { SectionHeading } from '@/src/components/ui/section-heading';
import { BotanicalAccent } from '@/src/components/ui/botanical-accent';

export function FounderSection() {
  return (
    <section
      id="founder"
      className="surface-grain relative overflow-hidden border-t border-[#C9A46B]/18 bg-[radial-gradient(ellipse_at_24%_48%,#3C1622_0%,#220C13_50%,#120609_100%)] py-24 md:py-32 lg:py-36"
    >
      <div className="relative mx-auto max-w-[1160px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Authentic Uploaded Founder Portrait with Shutter Reveal & Frame Corners */}
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5">
            <BotanicalAccent
              variant="branch"
              className="pointer-events-none absolute -top-20 -right-24 z-0 hidden w-64 -scale-x-100 rotate-6 opacity-78 sm:block"
            />

            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(10% 0 0 0)', scale: 1.03 }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)', scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="group frame-corners relative z-10 border border-[#C9A46B]/72 bg-[#18080D]/45 p-3 shadow-[0_32px_95px_rgba(0,0,0,0.68)] transition-all duration-500 hover:border-[#E7D2AE] sm:p-4"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#120609]">
                <img
                  src={MEDIA_ASSETS.founderPortrait}
                  alt="Pravalika Vemula, Founder and Principal Makeup Artist of Madhuram Studio"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="cinema-portrait-grade h-full w-full object-cover object-[center_14%] group-hover:scale-[1.05]"
                />
                {/* Soft dark-burgundy vignette centering focus on Pravalika */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center_38%,transparent_38%,rgba(18,6,9,0.58)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120609]/88 via-transparent to-[#120609]/12"
                />
                <div
                  aria-hidden="true"
                  className="hover-gold-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#E7D2AE]/18 to-transparent opacity-0 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
                  <span className="font-display text-2xl font-normal italic tracking-[0.01em] text-[#F6F2ED]">
                    {BRAND_INFO.founderName}
                  </span>
                  <span className="font-brand text-[10px] font-medium tracking-[0.26em] text-[#D4AA58] uppercase">
                    10+ Years
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bold Sans-Serif Founder Story */}
          <div className="lg:col-span-7 lg:pl-4">
            <SectionHeading
              title="Artistry with heart."
              script="The founder"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 space-y-5 font-sans text-[15px] font-light leading-[1.88] tracking-[0.012em] text-[#C8B8B3] sm:text-base"
            >
              <p>
                With over{' '}
                <strong className="font-medium text-[#F6F2ED]">
                  10+ years of professional makeup artistry
                </strong>
                ,{' '}
                <strong className="font-medium text-[#ECC878]">
                  Pravalika Vemula
                </strong>{' '}
                founded Madhuram Studio around a quiet belief: true luxury
                beauty never masks who you are—it refines, balances, and honours
                it.
              </p>
              <p>
                Known for seamless skin finishes, timeless South Indian bridal
                harmony, and calm chair-side presence during milestone wedding
                mornings, Pravalika personally curates the standards, product
                selections, and service rituals practiced across both our
                women&apos;s and men&apos;s suites.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.68, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 gap-6 border-y border-[#C9A46B]/28 py-7 sm:grid-cols-3"
            >
              <div>
                <p className="font-brand text-[9.5px] font-medium tracking-[0.24em] text-[#D4AA58] uppercase">
                  Principal Artist
                </p>
                <p className="mt-1.5 font-display text-2xl font-medium tracking-[0.005em] text-[#F6F2ED]">
                  {BRAND_INFO.founderName}
                </p>
              </div>
              <div>
                <p className="font-brand text-[9.5px] font-medium tracking-[0.24em] text-[#D4AA58] uppercase">
                  Experience
                </p>
                <p className="mt-1.5 font-display text-2xl font-medium tracking-[0.005em] text-[#F6F2ED]">
                  10+ Years
                </p>
              </div>
              <div>
                <p className="font-brand text-[9.5px] font-medium tracking-[0.24em] text-[#D4AA58] uppercase">
                  Specialisation
                </p>
                <p className="mt-1.5 font-display text-2xl font-medium tracking-[0.005em] text-[#F6F2ED]">
                  Bridal &amp; Airbrush
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="mt-9"
            >
              <a
                href="#booking"
                className="btn-sheen group inline-flex min-h-12 items-center gap-3 border border-[#C9A46B]/75 px-7 py-3.5 font-brand text-[10px] font-medium tracking-[0.26em] text-[#F5EFE8] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A46B] hover:bg-[#C9A46B] hover:text-[#120609]"
              >
                <span className="relative z-10">Request a Bridal Consultation</span>
                <ArrowRight
                  className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
