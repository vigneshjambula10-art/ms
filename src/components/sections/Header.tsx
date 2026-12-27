import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND_INFO, NAV_ITEMS } from '@/src/data/salonData';
import { cn } from '@/src/lib/utils';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#home');
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollMarker = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const el = document.querySelector(item.href);
        if (el instanceof HTMLElement && el.offsetTop <= scrollMarker) {
          setActiveHref(item.href);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
          scrolled
            ? 'border-b border-[#C9A46B]/22 bg-[#120609]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-5 md:h-22 md:px-10 lg:px-14">
          {/* Minimal circular crest + bold geometric sans wordmark */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C9A46B]/80 font-brand text-sm font-medium text-[#E7D2AE] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#C9A46B] group-hover:text-[#120609]"
            >
              M
            </span>
            <span className="font-brand text-sm font-medium tracking-[0.24em] text-[#F5EFE8] uppercase transition-colors duration-200 group-hover:text-[#E7D2AE] sm:text-[15px]">
              {BRAND_INFO.name}
            </span>
          </a>

          {/* Desktop Navigation: Exact 7 requested items */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 xl:flex xl:gap-8"
          >
            {NAV_ITEMS.slice(0, 6).map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'group relative shrink-0 whitespace-nowrap py-1 font-sans text-[11px] font-normal tracking-[0.22em] uppercase transition-colors duration-200',
                    isActive
                      ? 'text-[#E7D2AE]'
                      : 'text-[#F5EFE8]/78 hover:text-[#E7D2AE]'
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[#C9A46B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Primary Action + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-4">
            <a
              href="#booking"
              className="btn-sheen hidden shrink-0 whitespace-nowrap border border-[#C9A46B]/75 bg-transparent px-5 py-2.5 font-brand text-[10px] font-medium tracking-[0.24em] text-[#E7D2AE] uppercase transition-all duration-300 hover:border-[#C9A46B] hover:bg-[#C9A46B] hover:text-[#120609] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A46B] sm:inline-flex"
            >
              <span className="relative z-10">BOOK YOUR SLOT</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center border border-[#C9A46B]/45 text-[#F5EFE8] transition-colors hover:border-[#C9A46B] hover:text-[#E7D2AE] xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.7} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>

        {/* Fine champagne-gold scroll progress rail */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-gradient-to-r from-[#C9A46B]/50 via-[#E7D2AE] to-[#C9A46B]"
        />
      </header>

      {/* Responsive Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#120609]/98 backdrop-blur-lg xl:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex h-full flex-col justify-center gap-1 px-8 pt-20 pb-10"
            >
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.04 * idx + 0.08,
                    duration: 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    'flex items-center justify-between border-b border-[#F5EFE8]/10 py-4 font-display text-3xl font-normal tracking-[0.04em] transition-all hover:translate-x-1 hover:text-[#E7D2AE]',
                    item.href === '#booking'
                      ? 'italic text-[#D4AA58]'
                      : 'text-[#F5EFE8]'
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-serif text-base italic tracking-[0.08em] text-[#C9A46B]/80 tabular-nums">
                    0{idx + 1}.
                  </span>
                </motion.a>
              ))}

              <div className="mt-8 font-sans text-xs font-medium leading-relaxed tracking-[0.14em] text-[#C4B3AE] uppercase">
                <p>{BRAND_INFO.hours}</p>
                <p className="mt-1">{BRAND_INFO.phoneDisplay}</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
