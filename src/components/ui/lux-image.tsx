import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface LuxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  overlayClassName?: string;
  priority?: boolean;
  moodGrade?: 'none' | 'salon' | 'hero' | 'portrait';
}

export function LuxImage({
  src,
  alt,
  className,
  imgClassName,
  objectPosition = 'center center',
  overlayClassName,
  priority = false,
  moodGrade = 'none',
}: LuxImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const gradeClass =
    moodGrade === 'salon'
      ? 'brightness-[0.82] contrast-[1.06] saturate-[0.88]'
      : moodGrade === 'hero'
        ? 'brightness-[0.76] contrast-[1.08] saturate-[0.94]'
        : moodGrade === 'portrait'
          ? 'brightness-[0.92] contrast-[1.04] saturate-[0.94]'
          : '';

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[#1D0A10]',
        className
      )}
    >
      {/* Ambient burgundy blur-up shimmer until loaded */}
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#2B1018] via-[#1D0A10] to-[#120609] transition-opacity duration-700"
        />
      )}

      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={cn(
            'h-full w-full object-cover transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
            loaded
              ? moodGrade === 'salon'
                ? 'opacity-100 scale-[1.08] blur-0 origin-top-left'
                : 'opacity-100 scale-100 blur-0'
              : 'opacity-0 scale-[1.04] blur-sm',
            gradeClass,
            imgClassName
          )}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#3C1622]/80 via-[#1D0A10] to-[#120609] p-6 text-center"
        >
          <Sparkles className="h-5 w-5 text-[#C9A46B]/80" strokeWidth={1.5} />
          <span className="max-w-[20ch] font-display text-sm font-semibold tracking-wide text-[#F5EFE8]/82">
            {alt}
          </span>
        </div>
      )}

      {overlayClassName && (
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 transition-opacity duration-500',
            overlayClassName
          )}
        />
      )}
    </div>
  );
}
