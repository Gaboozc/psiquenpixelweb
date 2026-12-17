// Fuentes del video del hero (2,5 s aprobado por Gabe). Puro.
export const HERO_POSTER = '/video/hero-poster.webp';

// Rutas que el admin podía tener guardadas: no son un video personalizado.
const DEFAULT_URLS = new Set(['', '/video/hero-bg.mp4', '/video/hero-desktop.mp4']);

function responsiveSources(desktop) {
  const base = desktop ? '/video/hero-desktop' : '/video/hero-mobile';
  return [
    { src: `${base}.webm`, type: 'video/webm' },
    { src: `${base}.mp4`, type: 'video/mp4' },
  ];
}

// desktop: ≥ 768 px (escritorio y tableta, ≤ 1,5 MB); si no, móvil (≤ 400 KB).
export function heroSources({ desktop, videoUrl = '' }) {
  const custom = String(videoUrl ?? '').trim();
  if (DEFAULT_URLS.has(custom)) return responsiveSources(desktop);
  return [{ src: custom, type: 'video/mp4' }];
}
