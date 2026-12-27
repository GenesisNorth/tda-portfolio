import type { NextConfig } from 'next';

// Static export: `npm run build` writes a plain website to /out that any host can serve, cPanel included.
const config: NextConfig = { output: 'export', trailingSlash: true, images: { unoptimized: true } };
export default config;
