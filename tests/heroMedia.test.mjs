import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heroSources, HERO_POSTER } from '../src/lib/heroMedia.js';

test('escritorio y tableta usan hero-desktop (webm primero)', () => {
  assert.deepEqual(heroSources({ desktop: true }), [
    { src: '/video/hero-desktop.webm', type: 'video/webm' },
    { src: '/video/hero-desktop.mp4', type: 'video/mp4' },
  ]);
});

test('teléfono usa hero-mobile', () => {
  assert.equal(heroSources({ desktop: false })[0].src, '/video/hero-mobile.webm');
});

test('las rutas por defecto o heredadas del admin no cambian la selección', () => {
  for (const videoUrl of ['', '/video/hero-bg.mp4', '/video/hero-desktop.mp4', undefined, null]) {
    assert.equal(heroSources({ desktop: true, videoUrl })[0].src, '/video/hero-desktop.webm');
  }
});

test('un video personalizado desde el admin se respeta', () => {
  assert.deepEqual(heroSources({ desktop: false, videoUrl: '/video/otro.mp4' }), [{ src: '/video/otro.mp4', type: 'video/mp4' }]);
});

test('poster del hero', () => {
  assert.equal(HERO_POSTER, '/video/hero-poster.webp');
});
