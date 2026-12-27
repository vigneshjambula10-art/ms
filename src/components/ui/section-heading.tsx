import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/src/lib/utils';
import { CinematicLineReveal } from '@/src/components/ui/cinematic-reveal';

interface SectionHeadingProps {
  title: React.ReactNode;
  script?: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'gold' | 'ivory';
  className?: string;
}

/**
 * Haute-luxury editorial heading:
 * Graceful Cormorant Garamond serif headline paired with a delicate italic
 * champagne-gold subtitle line rising smoothly from an invisible baseline mask.
 */
export function SectionHeading({
  title,
  script,
  description,
  align = 'left',
  tone = 'ivory',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === 'center'
          ? 'mx-auto items-center text-center'
          : 'items-start text-left',
        'relative flex flex-col',
        className
      )}
    >
      {script && (
        <CinematicLineReveal delay={0.02}>
          <p className="mb-2.5 font-serif text-[22px] font-normal italic tracking-[0.02em] text-[#D4AA58] sm:text-[26px]">
            {script}
          </p>
        </CinematicLineReveal>
      )}

      <CinematicLineReveal delay={0.08}>
        <h2
          className={cn(
            'font-display text-[clamp(2.8rem,5.2vw,4.7rem)] font-medium leading-[1.02] tracking-[-0.015em] [text-wrap:balance]',
            tone === 'gold' ? 'text-[#ECC878]' : 'text-[#F6F2ED]'
          )}
        >
          {title}
        </h2>
      </CinematicLineReveal>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'mt-5 font-sans text-[15px] font-light leading-[1.82] tracking-[0.015em] text-[#C8B8B3] sm:text-base',
            align === 'center' ? 'max-w-xl' : 'max-w-lg'
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
