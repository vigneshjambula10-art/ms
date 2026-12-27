import React from 'react';
import { MEDIA_ASSETS } from '@/src/data/salonData';
import { cn } from '@/src/lib/utils';

interface BotanicalAccentProps {
  variant?: 'branch' | 'blossom' | 'leaf' | 'stem';
  className?: string;
}

/**
 * Fine-line champagne-gold botanical engravings echoing the exact Golden Makeswift
 * visual DNA. Uses pure-black backgrounds seamlessly dissolved via mix-blend-screen.
 */
export function BotanicalAccent({
  variant = 'branch',
  className,
}: BotanicalAccentProps) {
  const srcMap: Record<NonNullable<BotanicalAccentProps['variant']>, string> = {
    branch: MEDIA_ASSETS.botanicalBranch,
    blossom: MEDIA_ASSETS.botanicalBlossom,
    leaf: MEDIA_ASSETS.botanicalLeaf,
    stem: MEDIA_ASSETS.botanicalStem,
  };

  return (
    <img
      src={srcMap[variant]}
      alt=""
      aria-hidden="true"
      loading="eager"
      decoding="async"
      className={cn(
        'pointer-events-none select-none mix-blend-screen object-contain',
        className
      )}
    />
  );
}
