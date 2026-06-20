import { useEffect, useRef, useCallback } from 'react';
import { useReducedMotion } from './useReducedMotion';

interface TiltOptions {
  maxRotation?: number;
  liftZ?: number;
  perspective?: number;
  glowEnabled?: boolean;
}

export const useMouseTilt = (
  enabled: boolean = true,
  options: TiltOptions = {}
) => {
  const {
    maxRotation = 6,
    liftZ = 12,
    perspective = 800,
    glowEnabled = true,
  } = options;

  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rafRef = useRef(0);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const element = ref.current;
      if (!element) return;

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const rotateY = ((mouseX - centerX) / rect.width) * maxRotation;
        const rotateX = ((mouseY - centerY) / rect.height) * -maxRotation;

        element.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${liftZ}px)`;
        element.style.transition = 'transform 100ms ease';

        // Update glow position
        if (glowEnabled) {
          const percentX = ((mouseX / rect.width) * 100).toFixed(1);
          const percentY = ((mouseY / rect.height) * 100).toFixed(1);
          element.style.setProperty('--glow-x', `${percentX}%`);
          element.style.setProperty('--glow-y', `${percentY}%`);
        }
      });
    },
    [maxRotation, liftZ, perspective, glowEnabled]
  );

  const handleMouseLeave = useCallback(() => {
    const element = ref.current;
    if (!element) return;
    cancelAnimationFrame(rafRef.current);
    element.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
    element.style.transition = 'transform 500ms cubic-bezier(0.23, 1, 0.32, 1)';
  }, [perspective]);

  useEffect(() => {
    const isMobile = window.innerWidth < 1024;
    if (!enabled || isMobile || reduced || !ref.current) return;

    const element = ref.current;

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, reduced, handleMouseMove, handleMouseLeave]);

  return ref;
};
