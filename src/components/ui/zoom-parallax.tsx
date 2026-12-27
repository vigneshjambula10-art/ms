import React, { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { cn } from '@/src/lib/utils';

export interface ZoomParallaxImage {
  src: string;
  alt: string;
  label?: string;
  sublabel?: string;
  objectPosition?: string;
}

interface ZoomParallaxProps {
  images: ZoomParallaxImage[];
  className?: string;
}

/**
 * Adapted from Shaban Zoom Parallax (21st.dev) for Madhuram Studio.
 * Seven layered salon service photographs progressively zoom outward
 * on scroll inside a sticky cinematic viewport without horizontal overflow.
 */
export function ZoomParallax({ images, className }: ZoomParallaxProps) {
  const container = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [failedMap, setFailedMap] = useState<Record<number, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);

  // Subtle fading intro caption as the center frame zooms in
  const introOpacity = useTransform(scrollYProgress, [0, 0.22, 0.35], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.35], [0, -24]);

  // Subtle closing cue before the full service catalogue
  const outroOpacity = useTransform(scrollYProgress, [0.76, 0.9, 1], [0, 1, 1]);

  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

  // Seven distinct spatial slots matching Shaban's balanced composition
  // adjusted carefully so every frame stays cleanly cropped across viewports
  const slotClasses = [
    'h-[24vh] w-[52vw] sm:h-[26vh] sm:w-[34vw] lg:h-[28vh] lg:w-[26vw]',
    '-top-[26vh] left-[8vw] h-[22vh] w-[48vw] sm:-top-[28vh] sm:left-[6vw] sm:h-[28vh] sm:w-[36vw] lg:-top-[30vh] lg:left-[5vw] lg:h-[30vh] lg:w-[33vw]',
    '-top-[10vh] -left-[28vw] h-[30vh] w-[32vw] sm:-top-[10vh] sm:-left-[27vw] sm:h-[40vh] sm:w-[22vw] lg:-top-[9vh] lg:-left-[25vw] lg:h-[44vh] lg:w-[20vw]',
    'left-[29vw] h-[20vh] w-[32vw] sm:left-[28vw] sm:h-[24vh] sm:w-[25vw] lg:left-[27.5vw] lg:h-[26vh] lg:w-[24vw]',
    'top-[25vh] left-[7vw] h-[20vh] w-[36vw] sm:top-[27vh] sm:left-[6vw] sm:h-[24vh] sm:w-[24vw] lg:top-[28vh] lg:left-[5vw] lg:h-[25vh] lg:w-[20vw]',
    'top-[24vh] -left-[24vw] h-[20vh] w-[38vw] sm:top-[26vh] sm:-left-[22vw] sm:h-[24vh] sm:w-[30vw] lg:top-[27.5vh] lg:-left-[22.5vw] lg:h-[25vh] lg:w-[28vw]',
    'top-[22vh] left-[30vw] h-[15vh] w-[26vw] sm:top-[22.5vh] sm:left-[26vw] sm:h-[16vh] sm:w-[19vw] lg:top-[22.5vh] lg:left-[25vw] lg:h-[17vh] lg:w-[16vw]',
  ];

  // Accessible calm grid fallback for reduced motion preference
  if (prefersReducedMotion) {
    return (
      <div
        className={cn('mx-auto max-w-7xl px-6 py-16 md:px-10', className)}
        data-testid="zoom-parallax-reduced"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {images.slice(0, 7).map((img, idx) => (
            <figure
              key={`${img.src}-${idx}`}
              className={cn(
                'group relative overflow-hidden border border-[#B99A68]/20 bg-[#100D0F]',
                idx === 0 ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''
              )}
            >
              <div className={cn('w-full', idx === 0 ? 'aspect-[4/3] lg:h-full' : 'aspect-[4/3]')}>
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: img.objectPosition ?? 'center center' }}
                  className="h-full w-full object-cover"
                />
              </div>
              {img.label && (
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080809]/90 via-[#080809]/45 to-transparent p-4">
                  <p className="text-[10px] tracking-[0.22em] text-[#B99A68] uppercase">
                    {img.sublabel}
                  </p>
                  <p className="mt-0.5 font-serif text-lg text-[#F4EEE9]">
                    {img.label}
                  </p>
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={container}
      className={cn('relative h-[260vh] md:h-[300vh]', className)}
      data-testid="zoom-parallax-container"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#080809]">
        {/* Subtle burgundy depth halo behind zooming frames */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(70,28,43,0.28)_0%,rgba(8,8,9,0.96)_72%)]"
        />

        {/* Seven zooming image layers */}
        {images.slice(0, 7).map((image, index) => {
          const scale = scales[index % scales.length];
          const isFailed = failedMap[index];

          return (
            <motion.div
              key={`${image.src}-${index}`}
              style={{ scale }}
              className="pointer-events-none absolute top-0 flex h-full w-full items-center justify-center will-change-transform"
            >
              <div
                className={cn(
                  'group relative overflow-hidden border border-[#B99A68]/25 bg-[#100D0F] shadow-[0_24px_80px_rgba(0,0,0,0.65)]',
                  slotClasses[index]
                )}
              >
                {!isFailed ? (
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedMap((prev) => ({ ...prev, [index]: true }))
                    }
                    style={{
                      objectPosition: image.objectPosition ?? 'center center',
                    }}
                    className={cn(
                      'h-full w-full object-cover',
                      index === 6 ? 'brightness-[0.82] contrast-[1.06]' : 'brightness-[0.88]'
                    )}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#32121D]/60 p-3 text-center">
                    <span className="font-serif text-xs text-[#F4EEE9]/80">
                      {image.label ?? image.alt}
                    </span>
                  </div>
                )}

                {/* Subtle cinematic scrim + caption on outer layers */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080809]/70 via-transparent to-[#080809]/15"
                />
                {image.label && index !== 6 && (
                  <div className="absolute inset-x-0 bottom-0 p-2.5 md:p-3.5">
                    <p className="text-[8px] tracking-[0.22em] text-[#B99A68] uppercase sm:text-[9px]">
                      {image.sublabel}
                    </p>
                    <p className="mt-0.5 truncate font-serif text-xs text-[#F4EEE9] sm:text-sm md:text-base">
                      {image.label}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Bottom scroll cue cleanly anchored beneath frames */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="pointer-events-none absolute inset-x-0 bottom-5 z-10 flex justify-center px-6"
        >
          <div className="border border-[#B99A68]/30 bg-[#080809]/82 px-5 py-2 backdrop-blur-sm">
            <span className="text-[10px] font-medium tracking-[0.26em] text-[#B99A68] uppercase">
              Scroll to Immerse · Seven Expressions of Craft
            </span>
          </div>
        </motion.div>

        {/* Subtle end-of-parallax transition cue */}
        <motion.div
          style={{ opacity: outroOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-[7vh] z-10 flex flex-col items-center px-6 text-center"
        >
          <div className="border border-[#B99A68]/35 bg-[#080809]/82 px-6 py-3 backdrop-blur-sm">
            <p className="text-[11px] tracking-[0.26em] text-[#B99A68] uppercase">
              Signature Bridal Artistry · Complete Catalogue Below
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
