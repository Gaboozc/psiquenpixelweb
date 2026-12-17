import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NAV_ITEMS, isActivePath } from '../src/lib/siteNav.js';

test('la navegación tiene los 5 botones pixel con aria-label en español', () => {
  assert.deepEqual(
    NAV_ITEMS.map((i) => i.label),
    ['Inicio', 'Análisis', 'Podcast', 'Tienda', 'Comunidad'],
  );
  NAV_ITEMS.forEach((i) => assert.match(i.img, /^nav-(inicio|posts|media|tienda|comunidad)$/));
});

test('inicio solo está activo en "/"', () => {
  assert.equal(isActivePath('/', '/'), true);
  assert.equal(isActivePath('/blog', '/'), false);
});

test('una sección está activa en su ruta y subrutas, no en prefijos parecidos', () => {
  assert.equal(isActivePath('/blog', '/blog'), true);
  assert.equal(isActivePath('/blog/altair', '/blog'), true);
  assert.equal(isActivePath('/blogger', '/blog'), false);
});
