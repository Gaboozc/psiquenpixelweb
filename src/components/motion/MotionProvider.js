'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Capa de animación (prompt de animaciones, auditoría §4):
// - GSAP + ScrollTrigger: revelados sutiles de [data-reveal] (solo transform y
//   opacity), escalonados ≤ 6, limpiados con gsap.context().revert().
// - Lenis: SOLO escritorio con puntero fino; en móvil/táctil, scroll nativo.
// - prefers-reduced-motion: reduce ⇒ ni Lenis ni GSAP; todo visible.
// El contenido nunca depende de JS: sin JS, todo queda visible.
gsap.registerPlugin(ScrollTrigger);

const MOTION_OK = '(prefers-reduced-motion: no-preference)';
const LENIS_QUERY = `(min-width: 1024px) and (pointer: fine) and ${MOTION_OK}`;
const MAX_STAGGERED = 6;

function startLenis() {
  const lenis = new Lenis({ lerp: 0.12 });
  const tick = (time) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

function useDesktopLenis() {
  useEffect(() => {
    const mq = window.matchMedia(LENIS_QUERY);
    let stop = mq.matches ? startLenis() : null;
    const onChange = (e) => {
      stop?.();
      stop = e.matches ? startLenis() : null;
    };
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      stop?.();
    };
  }, []);
}

function belowFold(el) {
  return el.getBoundingClientRect().top > window.innerHeight;
}

function revealOnScroll(distance) {
  const targets = gsap.utils.toArray('[data-reveal]').filter(belowFold);
  gsap.set(targets, { autoAlpha: 0, y: distance });
  ScrollTrigger.batch(targets, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out', stagger: { each: 0.05, amount: 0.05 * MAX_STAGGERED }, overwrite: true }),
  });
}

function setupReveals(ctx) {
  ctx.add(() => {
    const mm = gsap.matchMedia();
    mm.add({ desktop: '(min-width: 1024px)', motion: MOTION_OK }, ({ conditions }) => {
      if (conditions.motion) revealOnScroll(conditions.desktop ? 12 : 8);
    });
  });
}

// Se espera a que el navegador quede ocioso: las fronteras de Suspense
// (loading.js) hidratan después del layout y GSAP no debe tocar su HTML antes.
function whenIdle(fn) {
  if ('requestIdleCallback' in window) {
    const handle = window.requestIdleCallback(fn, { timeout: 1200 });
    return () => window.cancelIdleCallback(handle);
  }
  const timer = window.setTimeout(fn, 300);
  return () => window.clearTimeout(timer);
}

function useScrollReveals(pathname) {
  useEffect(() => {
    const ctx = gsap.context(() => {});
    const cancel = whenIdle(() => setupReveals(ctx));
    return () => {
      cancel();
      ctx.revert();
    };
  }, [pathname]);
}

export default function MotionProvider() {
  const pathname = usePathname();
  useDesktopLenis();
  useScrollReveals(pathname);
  return null;
}
