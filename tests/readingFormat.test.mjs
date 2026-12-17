import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatReadingTime } from '../src/lib/readingFormat.js';

test('formato largo por defecto', () => {
  assert.equal(formatReadingTime(9), '9 min de lectura');
});

test('formato corto para tarjetas', () => {
  assert.equal(formatReadingTime(11, { short: true }), '11 min');
});

test('redondea minutos decimales', () => {
  assert.equal(formatReadingTime(9.6), '10 min de lectura');
});

test('valores inválidos, cero o negativos caen a 1 minuto', () => {
  for (const v of [undefined, null, 0, -3, Number.NaN, 'abc']) {
    assert.equal(formatReadingTime(v), '1 min de lectura');
  }
});
