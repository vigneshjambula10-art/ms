import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Subtle antique-champagne pointer ring for desktop fine-pointer devices.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;
    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = Boolean(
        target.closest('a, button, input, select, textarea, [role="tab"]')
      );
      setHovering(interactive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY, prefersReduced, visible]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        translateX: ringX,
        translateY: ringY,
        opacity: visible ? 1 : 0,
      }}
      animate={{
        width: hovering ? 48 : 24,
        height: hovering ? 48 : 24,
        borderColor: hovering
          ? 'rgba(231, 210, 174, 0.92)'
          : 'rgba(201, 164, 107, 0.55)',
        backgroundColor: hovering
          ? 'rgba(201, 164, 107, 0.12)'
          : 'rgba(201, 164, 107, 0)',
      }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-[80] -translate-x-1/2 -translate-y-1/2 rounded-full border"
    />
  );
}
