'use client';
import { useEffect, useRef } from 'react';

export default function Count({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current!;
    let frame = 0;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - t0) / 1300));
        el.textContent = Math.round(to * (1 - (1 - p) ** 4)).toLocaleString('en') + '+';
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    seen.observe(el);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <dd ref={ref}>{to.toLocaleString('en') + '+'}</dd>;
}
