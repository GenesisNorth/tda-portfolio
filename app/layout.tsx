import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import Nav from '@/components/Nav';
import { site } from '@/lib/site';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--archivo' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: '%s | Daniel Abe' },
  description: site.description,
  icons: '/assets/tda-logo-light.webp',
  openGraph: { type: 'website', siteName: 'Daniel Abe', images: ['/assets/share.jpg'] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#003333' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <footer>
          <img src="/assets/tda-logo-light.webp" alt="TDA" width={684} height={290} />
          <p>Salt and light.</p>
          <nav aria-label="Social">
            <a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a href={site.instagram} target="_blank" rel="noopener">Instagram</a>
            <a href={`mailto:${site.email}`}>Email</a>
          </nav>
          <small>© {new Date().getFullYear()} Daniel Abe</small>
        </footer>
      </body>
    </html>
  );
}
