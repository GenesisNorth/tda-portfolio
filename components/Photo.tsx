import type { ImgHTMLAttributes } from 'react';

/* Phones get the 800px "-sm" copy, large screens the full one. `full` is the pixel width of the large file. */
export default function Photo({ src, full, sizes = '(max-width: 760px) 60vw, 50vw', ...rest }: ImgHTMLAttributes<HTMLImageElement> & { src: string; full: number }) {
  return <img src={src} srcSet={`${src.replace('.webp', '-sm.webp')} 800w, ${src} ${full}w`} sizes={sizes} decoding="async" {...rest} />;
}
