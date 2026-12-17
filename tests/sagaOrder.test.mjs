import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  orderSaga, sagaNeighbors, shortGameLabel, cardBadge, sagaStepLabel,
} from '../src/lib/sagaOrder.js';

const post = (slug, extra) => ({ slug, title: slug, date: '2026-12-01', sagaSlug: 'ac', sagaOrder: 0, sagaIntro: false, ...extra });
// Desordenados a propósito (como llegan por fecha, más recientes primero).
const LIST = [
  post('altair', { title: 'Altaïr: la caída del ego', game: "Assassin's Creed I", sagaOrder: 1, date: '2026-12-10' }),
  post('desmond', { title: 'Desmond: ecos en el ADN', game: "Assassin's Creed", sagaIntro: true, date: '2026-12-08' }),
  post('ezio', { title: 'Ezio: trauma súbito', game: "Assassin's Creed II", sagaOrder: 2, date: '2026-12-06' }),
  post('connor', { title: 'Connor: la herida', game: "Assassin's Creed III", sagaOrder: 3, date: '2026-12-04' }),
  post('suelto', { sagaSlug: null }),
];

test('orden de saga: Desmond → Altaïr → Ezio → Connor', () => {
  assert.deepEqual(orderSaga(LIST, 'ac').map((p) => p.slug), ['desmond', 'altair', 'ezio', 'connor']);
});

test('empate de sagaOrder se desempata por fecha (más antiguo primero)', () => {
  const tie = [post('b', { sagaOrder: 1, date: '2026-12-09' }), post('a', { sagaOrder: 1, date: '2026-12-01' })];
  assert.deepEqual(orderSaga(tie, 'ac').map((p) => p.slug), ['a', 'b']);
});

test('sagaOrder ausente cuenta como 0', () => {
  const list = [post('x', { sagaOrder: 2 }), post('y', { sagaOrder: undefined })];
  assert.deepEqual(orderSaga(list, 'ac').map((p) => p.slug), ['y', 'x']);
});

test('vecinos de Altaïr: anterior Desmond, siguiente Ezio', () => {
  const { prev, next } = sagaNeighbors(LIST, 'altair');
  assert.equal(prev.slug, 'desmond');
  assert.equal(next.slug, 'ezio');
});

test('extremos de la saga no tienen vecino', () => {
  assert.equal(sagaNeighbors(LIST, 'desmond').prev, null);
  assert.equal(sagaNeighbors(LIST, 'connor').next, null);
});

test('post sin saga o inexistente no tiene vecinos', () => {
  assert.deepEqual(sagaNeighbors(LIST, 'suelto'), { prev: null, next: null });
  assert.deepEqual(sagaNeighbors(LIST, 'no-existe'), { prev: null, next: null });
});

test('abreviatura del juego', () => {
  assert.equal(shortGameLabel("Assassin's Creed II"), 'AC II');
  assert.equal(shortGameLabel('Assassin’s Creed'), 'AC');
  assert.equal(shortGameLabel('Hollow Knight'), 'HOLLOW KNIGHT');
  assert.equal(shortGameLabel(''), '');
  assert.equal(shortGameLabel(undefined), '');
});

test('etiqueta de tarjeta: juego corto · personaje', () => {
  assert.equal(cardBadge(LIST[0]), 'AC I · ALTAÏR');
  assert.equal(cardBadge({ title: 'Sin dos puntos', game: '' }), '');
  assert.equal(cardBadge({ title: 'Un título larguísimo que no es personaje: algo', game: 'Celeste' }), 'CELESTE');
});

test('etiqueta del paso de saga', () => {
  assert.equal(sagaStepLabel(LIST[1]), 'Introducción');
  assert.equal(sagaStepLabel(LIST[2]), 'AC II');
  assert.equal(sagaStepLabel({ sagaOrder: 4, game: '' }), 'Parte 4');
});

test('datos incompletos no rompen el orden ni las etiquetas', () => {
  const list = [post('b', { sagaOrder: undefined, date: '2026-12-02' }), post('a', { sagaOrder: undefined, date: '2026-12-01' })];
  assert.deepEqual(orderSaga(list, 'ac').map((p) => p.slug), ['a', 'b']);
  assert.deepEqual(orderSaga([...list].reverse(), 'ac').map((p) => p.slug), ['a', 'b']);
  assert.equal(cardBadge({}), '');
});
