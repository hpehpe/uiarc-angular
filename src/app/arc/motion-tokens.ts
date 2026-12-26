/**
 * Arc v2 Motion Tokens ported to Angular (CSS spring curves + Web Animations API presets).
 * Mirrors `kuratlielia/uiarc` `registry/motion-tokens.ts` with zero external animation dependencies.
 */
export const ARC_MOTION = {
  durationMs: {
    instant: 80,
    fast: 140,
    exit: 120,
    standard: 180,
    considered: 280,
    spring: 240,
  },
  ease: {
    enter: 'cubic-bezier(0.16, 1, 0.3, 1)',
    exit: 'cubic-bezier(0.7, 0, 0.84, 0)',
    standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
    inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
    spring: 'var(--ease-spring)',
  },
  press: {
    scale: 0.97,
    icon: 0.97,
    wide: 0.985,
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
