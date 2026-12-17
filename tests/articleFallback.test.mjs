import { test } from 'node:test';
import assert from 'node:assert/strict';
import { devSamplesEnabled, fallbackList, fallbackPost } from '../src/lib/articleFallback.js';

// Fake en memoria del puerto de datos de ejemplo.
const SAMPLES = [
  { slug: 'viejo', date: '2026-12-01', published: true },
  { slug: 'nuevo', date: '2026-12-10', published: true },
  { slug: 'borrador', date: '2026-12-11', published: false },
];
const DEV = { NODE_ENV: 'development' };
const PROD = { NODE_ENV: 'production' };

test('datos de ejemplo solo en development', () => {
  assert.equal(devSamplesEnabled(DEV), true);
  assert.equal(devSamplesEnabled(PROD), false);
  assert.equal(devSamplesEnabled({ NODE_ENV: 'test' }), false);
  assert.equal(devSamplesEnabled({}), false);
  assert.equal(devSamplesEnabled(undefined), false);
});

test('se pueden apagar en development con PNP_DEV_SAMPLES=off', () => {
  assert.equal(devSamplesEnabled({ NODE_ENV: 'development', PNP_DEV_SAMPLES: 'off' }), false);
});

test('fallback de lista en development: publicados, más recientes primero', () => {
  const list = fallbackList({ table: 'posts', env: DEV, samples: SAMPLES });
  assert.deepEqual(list.map((p) => p.slug), ['nuevo', 'viejo']);
});

test('fallback de lista en producción: vacío (comportamiento previo)', () => {
  assert.deepEqual(fallbackList({ table: 'posts', env: PROD, samples: SAMPLES }), []);
});

test('fallback de lista para otra tabla: vacío', () => {
  assert.deepEqual(fallbackList({ table: 'analyses', env: DEV, samples: SAMPLES }), []);
});

test('fallback de post: encuentra por slug solo en development', () => {
  assert.equal(fallbackPost({ table: 'posts', slug: 'nuevo', env: DEV, samples: SAMPLES }).slug, 'nuevo');
  assert.equal(fallbackPost({ table: 'posts', slug: 'nuevo', env: PROD, samples: SAMPLES }), null);
});

test('fallback de post: slug inexistente o borrador ⇒ null (404)', () => {
  assert.equal(fallbackPost({ table: 'posts', slug: 'nada', env: DEV, samples: SAMPLES }), null);
  assert.equal(fallbackPost({ table: 'posts', slug: 'borrador', env: DEV, samples: SAMPLES }), null);
});
