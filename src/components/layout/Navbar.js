'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS, isActivePath } from '@/lib/siteNav';

// Cabecera mobile-first (mockup v4): escudo + nombre en móvil, logotipo desde
// 640 px, botones pixel de Rams desde 1152 px y botón MENU por debajo.
function NavButton({ item, active, variant, onNavigate }) {
  const isDesktop = variant === 'desktop';
  return (
    <li>
      <Link
        className={isDesktop ? 'nav-btn' : 'mnav-btn'}
        href={item.href}
        aria-label={item.label}
        aria-current={active ? 'page' : undefined}
        onClick={onNavigate}
      >
        <Image
          className={isDesktop ? 'nav-btn-img' : 'mnav-btn-img'}
          src={`/brand/${item.img}-320.webp`}
          width={160}
          height={58}
          alt=""
          unoptimized
        />
      </Link>
    </li>
  );
}

function NavList({ pathname, variant, onNavigate }) {
  return (
    <ul>
      {NAV_ITEMS.map((item) => (
        <NavButton
          key={item.href}
          item={item}
          variant={variant}
          active={isActivePath(pathname, item.href)}
          onNavigate={onNavigate}
        />
      ))}
    </ul>
  );
}

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Psique 'n' Pixel, inicio">
      <Image className="shield" src="/brand/pnp-escudo-96w.webp" width={96} height={52} alt="" unoptimized priority />
      <span className="brand-mobile-name">Psique &apos;n&apos; Pixel</span>
      <Image
        className="logotipo"
        src="/brand/pnp-logotipo-horizontal-640.webp"
        width={320}
        height={82}
        alt=""
        unoptimized
        priority
      />
    </Link>
  );
}

function MenuButton({ open, onToggle }) {
  return (
    <button
      className={open ? 'menu-btn' : 'menu-btn menu-btn-img'}
      type="button"
      aria-expanded={open}
      aria-controls="menu-movil"
      aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
      onClick={onToggle}
    >
      {open ? (
        <>
          <Image className="bars-img" src="/brand/icono-menu-bars.webp" width={77} height={63} alt="" unoptimized />
          <span>CERRAR</span>
        </>
      ) : (
        <Image src="/brand/nav-menu-movil-240.webp" width={120} height={45} alt="" unoptimized priority />
      )}
    </button>
  );
}

function useEscapeToClose(open, close) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);
}

export default function Navbar() {
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  useEscapeToClose(open, close);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <nav className="nav-desktop" aria-label="Principal">
          <NavList pathname={pathname} variant="desktop" />
        </nav>
        <MenuButton open={open} onToggle={() => setOpen((v) => !v)} />
      </div>
      <nav className="mobile-menu" id="menu-movil" aria-label="Principal (móvil)" hidden={!open}>
        <NavList pathname={pathname} variant="mobile" onNavigate={close} />
      </nav>
    </header>
  );
}
