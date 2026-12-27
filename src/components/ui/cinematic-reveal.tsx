import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/src/lib/utils';

interface CinematicFrameRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

/**
 * Smooth cinema shutter wipe reveal driven by an unshifted outer ref observer
 * so elements never stall invisible outside overflow/clip boundaries.
 */
export function CinematicFrameReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
}: CinematicFrameRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const initialClip =
    direction === 'left'
      ? 'inset(0 100% 0 0)'
      : direction === 'right'
        ? 'inset(0 0 0 100%)'
        : 'inset(12% 0 0 0)';

  return (
    <div ref={ref} className={cn('relative', className)}>
      <motion.div
        initial={{ clipPath: initialClip, opacity: 0, scale: 1.03 }}
        animate={
          inView
            ? { clipPath: 'inset(0% 0 0 0)', opacity: 1, scale: 1 }
            : { clipPath: initialClip, opacity: 0, scale: 1.03 }
        }
        transition={{
          duration: 0.85,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface CinematicLineRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Crisp typographic line mask reveal rising cleanly from an invisible baseline.
 * Observes the unshifted outer mask container so headlines always trigger reliably.
 */
export function CinematicLineReveal({
  children,
  className,
  delay = 0,
}: CinematicLineRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <span ref={ref} className={cn('block overflow-hidden', className)}>
      <motion.span
        initial={{ y: '108%', opacity: 0 }}
        animate={
          inView ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }
        }
        transition={{
          duration: 0.72,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="block will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}
