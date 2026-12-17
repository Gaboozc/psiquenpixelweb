import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isExpectedDevMiss, logReadFailure } from '../src/lib/readLog.js';

const MISSING_KEY = 'Falta SUPABASE_SERVICE_ROLE_KEY en el entorno.';
const MISSING_URL = 'Falta SUPABASE_URL (o NEXT_PUBLIC_SUPABASE_URL) en el entorno.';

function fakeConsole() {
  const calls = [];
  return { calls, error: (...a) => calls.push(['error', ...a]), warn: (...a) => calls.push(['warn', ...a]) };
}

test('sin credenciales en development es el respaldo esperado', () => {
  assert.equal(isExpectedDevMiss({ NODE_ENV: 'development' }, MISSING_KEY), true);
  assert.equal(isExpectedDevMiss({ NODE_ENV: 'development' }, MISSING_URL), true);
});

test('sin credenciales fuera de development no es esperado', () => {
  assert.equal(isExpectedDevMiss({ NODE_ENV: 'production' }, MISSING_KEY), false);
  assert.equal(isExpectedDevMiss({ NODE_ENV: 'test' }, MISSING_KEY), false);
  assert.equal(isExpectedDevMiss(undefined, MISSING_KEY), false);
});

test('otros errores en development no son esperados', () => {
  assert.equal(isExpectedDevMiss({ NODE_ENV: 'development' }, 'fetch failed'), false);
  assert.equal(isExpectedDevMiss({ NODE_ENV: 'development' }, undefined), false);
});

test('respaldo esperado en development: aviso (warn), nunca error', () => {
  const c = fakeConsole();
  logReadFailure('list posts', new Error(MISSING_KEY), { NODE_ENV: 'development' }, c);
  assert.equal(c.calls.length, 1);
  assert.equal(c.calls[0][0], 'warn');
  assert.ok(c.calls[0][1].startsWith('[supabase] list posts: ' + MISSING_KEY));
});

test('error real en development: console.error', () => {
  const c = fakeConsole();
  logReadFailure('list posts', new Error('fetch failed'), { NODE_ENV: 'development' }, c);
  assert.deepEqual(c.calls, [['error', '[supabase] list posts: fetch failed']]);
});

test('sin credenciales en producción: console.error como antes', () => {
  const c = fakeConsole();
  logReadFailure('read site_content/home', new Error(MISSING_KEY), { NODE_ENV: 'production' }, c);
  assert.deepEqual(c.calls, [['error', '[supabase] read site_content/home: ' + MISSING_KEY]]);
});

test('error sin mensaje: texto genérico', () => {
  const c = fakeConsole();
  logReadFailure('list sagas', {}, { NODE_ENV: 'production' }, c);
  logReadFailure('list sagas', undefined, { NODE_ENV: 'production' }, c);
  assert.deepEqual(c.calls.map((x) => x[1]), ['[supabase] list sagas: error desconocido', '[supabase] list sagas: error desconocido']);
});
