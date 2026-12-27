'use client';

/* Starting one clip pauses the others */
export default function Clip({ name, label }: { name: string; label: string }) {
  return (
    <video controls playsInline preload="none" width={960} height={720} aria-label={label}
      poster={`/media/${name}.webp`} src={`/media/${name}.mp4`}
      onPlay={e => document.querySelectorAll('video').forEach(v => { if (v !== e.currentTarget) v.pause(); })} />
  );
}
