import { useEffect, useRef, useState } from 'react';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px]"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left"
        style={{
          transform: `scaleX(${progress})`,
          background: 'var(--gradient-gold)',
          transition: 'transform 120ms linear',
        }}
      />
      <span
        className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: `${progress * 100}%`,
          background: 'var(--gold-soft)',
          boxShadow: '0 0 12px 3px oklch(0.85 0.12 85 / 0.7)',
          transition: 'left 120ms linear',
        }}
      />
    </div>
  );
}

export function CursorFlowers() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const aura = document.createElement('div');
    aura.className = 'gold-aura';
    container.appendChild(aura);

    let x = -200;
    let y = -200;
    let targetX = -200;
    let targetY = -200;
    let rafId = 0;

    const tick = () => {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      aura.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    let lastSpawn = 0;

    const buildFlowerSvg = (petals: number) => {
      let markup = '';
      for (let i = 0; i < petals; i++) {
        markup += `<ellipse cx="0" cy="-9" rx="3.4" ry="8" transform="rotate(${(360 / petals) * i})" />`;
      }
      return `<svg viewBox="-14 -14 28 28" width="100%" height="100%"><g fill="currentColor">${markup}</g><circle r="3.1" fill="oklch(0.42 0.09 35)" /></svg>`;
    };

    const spawnFlower = (
      cx: number,
      cy: number,
      size: number,
      petals: number,
      burst: boolean,
    ) => {
      const el = document.createElement('span');
      el.className = burst ? 'gold-flower gold-flower--burst' : 'gold-flower';
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.setProperty('--bloom-rot', `${Math.random() * 90 - 45}deg`);
      el.innerHTML = buildFlowerSvg(petals);
      container.appendChild(el);
      window.setTimeout(() => el.remove(), burst ? 2200 : 1400);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const now = performance.now();
      if (now - lastSpawn < 90) return;
      lastSpawn = now;
      spawnFlower(
        e.clientX + (Math.random() * 18 - 9),
        e.clientY + (Math.random() * 18 - 9),
        12 + Math.random() * 10,
        6,
        false,
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnFlower(e.clientX, e.clientY, 54, 8, true);
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6;
        window.setTimeout(
          () =>
            spawnFlower(
              e.clientX + Math.cos(angle) * 34,
              e.clientY + Math.sin(angle) * 34,
              14,
              6,
              false,
            ),
          90 * i,
        );
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      aura.remove();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-30"
      aria-hidden="true"
    />
  );
}
