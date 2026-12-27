'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const links = [['Work', '/#work'], ['Focus', '/#focus'], ['Evidence', '/#evidence'], ['People', '/#people'], ['Speaking', '/#speaking']];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const scroll = () => setSolid(scrollY > 40);
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    scroll();
    addEventListener('scroll', scroll, { passive: true });
    addEventListener('keydown', key);
    return () => { removeEventListener('scroll', scroll); removeEventListener('keydown', key); };
  }, []);
  const close = () => setOpen(false);
  return (
    <header className={`nav${solid ? ' solid' : ''}${open ? ' open' : ''}`}>
      <Link href="/" className="logo" onClick={close}><img src="/assets/tda-logo-light.webp" alt="TDA, Daniel Abe" width={684} height={290} /></Link>
      <button className="menu" id="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="links" aria-label="Main">
        {links.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <Link href="/articles/" onClick={close}>Articles</Link>
        <a href="/#contact" className="pill" onClick={close}>Work with me</a>
      </nav>
    </header>
  );
}
