import { useEffect, useState } from 'react';

const REDUCED_MOTION_KEY = 'wedding-reduced-motion';

function resolveReduced(stored: string | null, mediaMatches: boolean): boolean {
  return stored === 'true' || (stored !== 'false' && mediaMatches);
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      let stored: string | null = null;
      try {
        stored = window.localStorage.getItem(REDUCED_MOTION_KEY);
      } catch {
        // ignore storage errors
      }
      setReduced(resolveReduced(stored, mq.matches));
    };

    update();
    mq.addEventListener('change', update);
    window.addEventListener('storage', update);
    return () => {
      mq.removeEventListener('change', update);
      window.removeEventListener('storage', update);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(reduced);
    return () => {
      delete document.documentElement.dataset.reducedMotion;
    };
  }, [reduced]);

  const toggle = () => {
    const next = !reduced;
    try {
      window.localStorage.setItem(REDUCED_MOTION_KEY, String(next));
    } catch {
      // ignore storage errors
    }
    setReduced(next);
  };

  return { reduced, toggle };
}
