'use client';
import { useEffect, useRef } from 'react';

const text = 'The energy industry does not only need people who understand technical problems. It needs people who can connect technical knowledge to commercial decisions, strategic thinking and measurable value. That is where I thrive.';
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/* Noise resolving into a clear signal */
let noise = 'M0 170', clean = 'M640 150';
for (let x = 4; x <= 640; x += 4) {
  const fade = 1 - (x / 640) ** 2;
  noise += `L${x} ${(160 - (x / 640) * 10 + (Math.sin(x * 0.9) * 46 + Math.sin(x * 0.37 + 2) * 40 + Math.sin(x * 1.7) * 24) * fade).toFixed(1)}`;
}
for (let x = 650; x <= 1200; x += 10) {
  const u = (x - 640) / 560;
  clean += `L${x} ${(150 - 135 * u * u * (3 - 2 * u)).toFixed(1)}`;
}

export default function Work() {
  const statement = useRef<HTMLParagraphElement>(null), signal = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const st = statement.current!, svg = signal.current!, words = [...st.children];
    const scroll = () => {
      const b = st.getBoundingClientRect();
      const lit = clamp((innerHeight * 0.85 - b.top) / (b.height + innerHeight * 0.3)) * words.length;
      words.forEach((w, i) => w.classList.toggle('off', i >= lit));
      const g = clamp((innerHeight * 0.95 - svg.getBoundingClientRect().top) / (innerHeight * 0.5));
      svg.style.clipPath = `inset(-40% ${(1 - g) * 102}% -40% -2%)`;
    };
    scroll();
    addEventListener('scroll', scroll, { passive: true });
    addEventListener('resize', scroll);
    return () => { removeEventListener('scroll', scroll); removeEventListener('resize', scroll); };
  }, []);
  return (
    <section className="work" id="work">
      <p className="statement" ref={statement}>{text.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>
      <figure className="signal">
        <svg id="signal" ref={signal} viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true">
          <path className="noise" d={noise} /><path className="clean" d={clean} />
        </svg>
        <figcaption>
          <div><h3>Read the data</h3><p>Technical and commercial data from projects and initiatives across the upstream value chain.</p></div>
          <div><h3>Find the signal</h3><p>Evaluate opportunities and translate complex information into actionable business insight.</p></div>
          <div><h3>Move the decision</h3><p>Support the choices that improve project outcomes and create measurable value.</p></div>
        </figcaption>
      </figure>
    </section>
  );
}
