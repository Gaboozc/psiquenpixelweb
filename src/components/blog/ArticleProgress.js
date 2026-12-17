'use client';

import { useEffect } from 'react';

// Barra de progreso de lectura (móvil/tablet) y resaltado del apartado activo
// del índice. Solo transform (scaleX) y atributos; sin estado de React, para no
// re-renderizar el artículo en cada scroll.
function readProgress(prose) {
  const rect = prose.getBoundingClientRect();
  const total = rect.height - window.innerHeight;
  if (total <= 0) return rect.top < 0 ? 1 : 0;
  return Math.min(1, Math.max(0, -rect.top / total));
}

function paintProgress(prose) {
  const p = readProgress(prose);
  const pct = Math.round(p * 100);
  document.querySelectorAll('[data-progress-bar]').forEach((el) => el.style.setProperty('--p', p));
  document.querySelectorAll('[data-progress]').forEach((el) => el.setAttribute('aria-valuenow', String(pct)));
  document.querySelectorAll('[data-progress-text]').forEach((el) => (el.textContent = `${pct}%`));
}

function markActive(id) {
  document.querySelectorAll('[data-toc] a').forEach((a) => {
    if (a.getAttribute('href') === `#${id}`) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
}

function watchHeadings(prose) {
  const io = new IntersectionObserver(
    (entries) => entries.filter((e) => e.isIntersecting).forEach((e) => markActive(e.target.id)),
    { rootMargin: '0px 0px -70% 0px' },
  );
  prose.querySelectorAll('h2[id]').forEach((h) => io.observe(h));
  return io;
}

export default function ArticleProgress() {
  useEffect(() => {
    const prose = document.querySelector('.article-prose');
    if (!prose) return undefined;
    const onScroll = () => paintProgress(prose);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = watchHeadings(prose);
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);
  return null;
}
