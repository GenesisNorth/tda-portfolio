'use client';
import { useEffect, useRef } from 'react';

/* A live seismic section behind the hero. It reacts to the pointer and pauses off screen. */
export default function Seismic() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d')!, hero = cv.parentElement!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phone = matchMedia('(max-width: 760px)').matches;
    const gap = 1000 / (phone ? 30 : 60) - 3; // cap the frame rate to save battery
    let last = 0;
    let W = 0, H = 0, px = 0.72, tx = 0.72, energy = 1, visible = true, frame = 0;
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * d; cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const rows = 30, step = Math.max(4, W / 260);
      const ink = ctx.createLinearGradient(0, 0, W, 0);
      ink.addColorStop(0, 'rgba(90,190,180,.12)');
      ink.addColorStop(0.45, 'rgba(90,190,180,.38)');
      ink.addColorStop(1, 'rgba(150,230,215,.85)');
      for (let r = 0; r < rows; r++) {
        const base = H * (0.13 + (r / rows) * 0.92), k = r * 0.55;
        ctx.beginPath();
        for (let x = -step; x <= W + step; x += step) {
          const u = x / W;
          const structure = Math.exp(-(((u - 0.74) / 0.24) ** 2)) * H * 0.1; // the anticline
          const wake = Math.exp(-(((u - px) / 0.13) ** 2)) * energy; // the pointer
          const trace = Math.sin(u * 34 + k * 2.1 + t * 0.9) * Math.sin(u * 13 - k + t * 0.5);
          const y = base - structure * (1 - (r / rows) * 0.4) - trace * (3 + 9 * u + 24 * wake);
          if (x < 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        const pay = r === 11; // the pay zone
        ctx.strokeStyle = pay ? '#ff6a2b' : ink;
        ctx.lineWidth = pay ? 3 : 1.2;
        ctx.stroke();
      }
    };
    const loop = (ms: number) => {
      if (visible) frame = requestAnimationFrame(loop); else frame = 0;
      if (ms - last < gap) return;
      last = ms;
      px += (tx - px) * 0.06;
      energy += (0.55 - energy) * 0.02;
      draw(ms / 1000);
    };
    const resized = new ResizeObserver(() => { size(); draw(2); });
    resized.observe(cv);
    const move = (e: PointerEvent) => { tx = e.clientX / W; energy = Math.min(1.5, energy + 0.03); };
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    if (!still) { hero.addEventListener('pointermove', move); seen.observe(hero); }
    return () => { visible = false; cancelAnimationFrame(frame); resized.disconnect(); seen.disconnect(); hero.removeEventListener('pointermove', move); };
  }, []);
  return <canvas id="seismic" ref={ref} aria-hidden="true" />;
}
