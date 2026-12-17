'use client';

import { useEffect, useRef } from 'react';
import { HERO_POSTER, heroSources } from '@/lib/heroMedia';

// Video del hero (2,5 s). El poster WebP se pinta de inmediato (fondo CSS); el
// video se pide después de hidratar, según el ancho (≥ 768 px: desktop/tablet;
// si no, móvil) y entra con fundido al reproducirse. Con prefers-reduced-motion
// o Save-Data no se descarga nada: queda solo el poster.
const SKIP_QUERY = '(prefers-reduced-motion: reduce)';
const DESKTOP_QUERY = '(min-width: 768px)';

function shouldSkipVideo() {
  return window.matchMedia(SKIP_QUERY).matches || Boolean(navigator.connection?.saveData);
}

function loadSources(video, videoUrl) {
  const desktop = window.matchMedia(DESKTOP_QUERY).matches;
  const playable = heroSources({ desktop, videoUrl }).find((s) => video.canPlayType(s.type));
  if (!playable) return false;
  video.src = playable.src;
  return true;
}

function pauseWhenHidden(video) {
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  });
  io.observe(video);
  return io;
}

export default function HeroVideo({ videoUrl }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || shouldSkipVideo() || !loadSources(video, videoUrl)) return undefined;
    const onPlaying = () => video.classList.add('is-playing');
    video.addEventListener('playing', onPlaying);
    const io = pauseWhenHidden(video);
    return () => {
      io.disconnect();
      video.removeEventListener('playing', onPlaying);
      video.pause();
    };
  }, [videoUrl]);

  return (
    <video
      ref={ref}
      className="hero-video"
      poster={HERO_POSTER}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
