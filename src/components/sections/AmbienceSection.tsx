import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AMBIENCE_GALLERY, type AmbienceItem } from '@/src/data/salonData';
import { SectionHeading } from '@/src/components/ui/section-heading';
import { cn } from '@/src/lib/utils';

export function AmbienceSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected =
    selectedIndex !== null ? AMBIENCE_GALLERY[selectedIndex] : null;

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + AMBIENCE_GALLERY.length) % AMBIENCE_GALLERY.length
    );
  }, []);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % AMBIENCE_GALLERY.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, goPrev, goNext]);

  const [wide, crescent, entrance, washLounge, windowStations] =
    AMBIENCE_GALLERY;

  const renderTile = (
    item: AmbienceItem,
    index: number,
    indexLabel: string,
    aspectClass: string,
    spanClass: string
  ) => (
    <motion.figure
      key={item.id}
      initial={{ opacity: 0, y: 28, clipPath: 'inset(8% 0 0 0)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group frame-corners relative border border-[#C9A46B]/28 bg-[#18080D] p-2.5 transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A46B]/85 hover:shadow-[0_28px_80px_rgba(0,0,0,0.58)]',
        spanClass
      )}
    >
      <button
        type="button"
        onClick={() => setSelectedIndex(index)}
        aria-label={`Expand ${item.title}`}
        className={cn(
          'relative block w-full overflow-hidden bg-[#120609] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A46B]',
          aspectClass
        )}
      >
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          style={{ objectPosition: item.objectPosition ?? 'center center' }}
          className="cinema-photo-grade h-full w-full origin-top-left scale-[1.08] object-cover group-hover:scale-[1.13]"
        />
        {/* Deep dark-burgundy vignette taming daylight ceiling glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_28%,rgba(18,6,9,0.72)_100%)] transition-opacity duration-700 group-hover:opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120609]/96 via-[#1D0A10]/48 to-[#120609]/18 transition-opacity duration-700 group-hover:opacity-74"
        />
        {/* Diagonal champagne sheen on hover */}
        <div
          aria-hidden="true"
          className="hover-gold-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#E7D2AE]/20 to-transparent opacity-0 group-hover:opacity-100"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
          <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
            <p className="font-serif text-base italic tracking-[0.04em] text-[#D4AA58]">
              {indexLabel}
            </p>
            <h3 className="mt-0.5 font-display text-[28px] font-medium leading-[1.1] tracking-[0.005em] text-[#F6F2ED] sm:text-[32px]">
              {item.title}
            </h3>
            <p className="mt-1.5 hidden max-w-md font-sans text-sm font-light text-[#E3D7D2] sm:block">
              {item.caption}
            </p>
          </div>
          <span className="hidden h-10 w-10 shrink-0 items-center justify-center border border-[#C9A46B]/55 bg-[#120609]/72 text-[#E7D2AE] backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#C9A46B] group-hover:text-[#120609] sm:flex">
            <Maximize2 className="h-4 w-4" strokeWidth={1.7} />
          </span>
        </div>
      </button>
    </motion.figure>
  );

  return (
    <section
      id="ambience"
      className="surface-grain relative border-t border-[#C9A46B]/18 bg-[#1D0A10] py-24 md:py-32 lg:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1160px] px-6 md:px-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            title="Our sanctuary."
            script="Inside Madhuram"
            description="Every detail is designed to make your time with us feel extraordinary."
          />
          <p className="font-brand text-[10px] font-medium tracking-[0.26em] text-[#A5928D] uppercase">
            Real Studio Photography · Mukarampur
          </p>
        </div>

        {/* All 5 real uploaded Madhuram Studio ambience photographs */}
        <div className="mt-16 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {renderTile(
            wide,
            0,
            '01 · Main Styling Floor',
            'aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10]',
            'lg:col-span-12'
          )}
          {renderTile(
            crescent,
            1,
            '02 · Crescent Spa Suite',
            'aspect-[16/10] lg:h-[430px]',
            'lg:col-span-8'
          )}
          {renderTile(
            entrance,
            2,
            '03 · Studio Entrance',
            'aspect-[3/4] lg:h-[430px]',
            'lg:col-span-4'
          )}
          {renderTile(
            windowStations,
            4,
            '04 · Daylight Styling Bays',
            'aspect-[3/4] lg:h-[430px]',
            'lg:col-span-5'
          )}
          {renderTile(
            washLounge,
            3,
            '05 · Wash & Spa Panorama',
            'aspect-[16/10] lg:h-[430px]',
            'lg:col-span-7'
          )}
        </div>
      </div>

      {/* Lightbox Modal with Prev/Next & Keyboard Navigation */}
      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#120609]/96 p-4 backdrop-blur-md md:p-10"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image preview"
              className="fixed top-5 right-5 z-20 flex h-11 w-11 items-center justify-center border border-[#C9A46B]/55 bg-[#1D0A10]/90 text-[#F5EFE8] transition-colors hover:border-[#E7D2AE] hover:bg-[#C9A46B] hover:text-[#120609]"
            >
              <X className="h-5 w-5" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous ambience photograph"
              className="fixed top-1/2 left-4 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#C9A46B]/50 bg-[#1D0A10]/85 text-[#F5EFE8] transition-colors hover:border-[#E7D2AE] hover:bg-[#C9A46B] hover:text-[#120609] md:left-7"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next ambience photograph"
              className="fixed top-1/2 right-4 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#C9A46B]/50 bg-[#1D0A10]/85 text-[#F5EFE8] transition-colors hover:border-[#E7D2AE] hover:bg-[#C9A46B] hover:text-[#120609] md:right-7"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.7} />
            </button>

            <motion.div
              key={selected.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden border border-[#C9A46B]/48 bg-[#1D0A10]"
            >
              <img
                src={selected.src}
                alt={selected.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full bg-[#120609] object-contain brightness-[0.9] contrast-[1.08] saturate-[0.95]"
              />
              <div className="flex flex-col justify-between gap-2 border-t border-[#F5EFE8]/12 px-6 py-4 sm:flex-row sm:items-center">
                <div>
                  <h4 className="font-display text-2xl font-medium tracking-[0.005em] text-[#F6F2ED]">
                    {selected.title}
                  </h4>
                  <p className="mt-0.5 font-sans text-sm font-light text-[#C8B8B3]">
                    {selected.caption}
                  </p>
                </div>
                <span className="whitespace-nowrap font-serif text-base italic tracking-[0.12em] text-[#E7D2AE] tabular-nums">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(AMBIENCE_GALLERY.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
