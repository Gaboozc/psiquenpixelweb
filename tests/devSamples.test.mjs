import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEV_SAMPLE_POSTS } from '../src/lib/devSamples.js';
import { orderSaga, sagaNeighbors } from '../src/lib/sagaOrder.js';
import { fallbackList } from '../src/lib/articleFallback.js';

test('los 4 ejemplos de dev están publicados y forman la saga en orden', () => {
  assert.equal(DEV_SAMPLE_POSTS.length, 4);
  assert.ok(DEV_SAMPLE_POSTS.every((p) => p.published));
  assert.deepEqual(
    orderSaga(DEV_SAMPLE_POSTS, 'assassins-creed').map((p) => p.slug.split('-')[0]),
    ['desmond', 'altair', 'ezio', 'connor'],
  );
});

test('Altaïr: anterior Desmond, siguiente Ezio', () => {
  const { prev, next } = sagaNeighbors(DEV_SAMPLE_POSTS, 'altair-caida-del-ego-camino-estoico');
  assert.match(prev.slug, /^desmond/);
  assert.match(next.slug, /^ezio/);
});

test('el listado de ejemplo sigue el orden del mockup (más recientes primero)', () => {
  const list = fallbackList({ table: 'posts', env: { NODE_ENV: 'development' }, samples: DEV_SAMPLE_POSTS });
  assert.deepEqual(list.map((p) => p.slug.split('-')[0]), ['altair', 'desmond', 'ezio', 'connor']);
});

test('ningún ejemplo aparece en producción', () => {
  assert.deepEqual(fallbackList({ table: 'posts', env: { NODE_ENV: 'production' }, samples: DEV_SAMPLE_POSTS }), []);
});
