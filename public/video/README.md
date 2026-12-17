# Video del hero

Video aprobado por Gabe (2,5 s, sin el destello final, loop suave), generado en /workspace/pnp-web-mockups/video/:

- `hero-desktop.webm` / `hero-desktop.mp4`: escritorio y tableta (≥ 768 px), ≤ 1,5 MB, sin audio.
- `hero-mobile.webm` / `hero-mobile.mp4`: teléfono (< 768 px), ≤ 400 KB, sin audio; arranca después del poster.
- `hero-poster.webp`: poster inmediato y única imagen con `prefers-reduced-motion: reduce` o Save-Data.

La selección vive en `src/lib/heroMedia.js` y `src/components/home/HeroVideo.js`.
`hero-bg.mp4` y `video-introductorio.mp4` son los archivos anteriores: ya no se referencian en el código.
