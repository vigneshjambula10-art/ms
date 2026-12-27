import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BRAND_INFO } from '@/src/data/salonData';

/**
 * Brief dark burgundy velvet curtain on initial visit (0.98s hold + smooth exit).
 * Strictly pointer-events-none during exit and skipped under prefers-reduced-motion.
 */
export function IntroCurtain() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 980);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,#2B1018_0%,#120609_78%)]"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.28 } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex h-13 w-13 items-center justify-center rounded-full border border-[#C9A46B]/80 font-brand text-xl font-medium text-[#E7D2AE]">
              M
            </div>
            <p className="mt-5 font-brand text-2xl font-medium tracking-[0.26em] text-[#F5EFE8] uppercase sm:text-3xl">
              {BRAND_INFO.name}
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 h-px w-28 origin-center bg-[#C9A46B]"
            />
            <p className="mt-3 font-sans text-[11px] font-normal tracking-[0.34em] text-[#C9A46B] uppercase">
              {BRAND_INFO.descriptor}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
