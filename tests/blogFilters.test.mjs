import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  BLOG_CHIPS, filterPosts, resultsLabel, chipFromTag, isTeaser, normalizeText,
} from '../src/lib/blogFilters.js';

const POSTS = [
  { slug: 'altair', title: 'Altaïr: la caída del ego', excerpt: 'Estoicismo', game: "Assassin's Creed I", category: 'Psicología', tags: ['Ego'], sagaSlug: 'assassins-creed' },
  { slug: 'ezio', title: 'Ezio: trauma súbito', excerpt: 'Ira y duelo', game: "Assassin's Creed II", category: 'Psicología', tags: ['Trauma'] },
  { slug: 'gamer', title: 'La cultura del speedrun', excerpt: '', game: 'Celeste', category: 'Cultura gamer', tags: undefined },
  { slug: 'connor', title: 'Connor', excerpt: null, game: undefined, category: undefined, tags: ['Identidad', 'Abrebocas'] },
];
const slugs = (list) => list.map((p) => p.slug);

test('hay 4 chips y el primero es TODAS', () => {
  assert.deepEqual(BLOG_CHIPS.map((c) => c.label), ['TODAS', "ASSASSIN'S CREED", 'PSICOLOGÍA', 'CULTURA GAMER']);
});

test('sin filtros devuelve todo', () => {
  assert.equal(filterPosts(POSTS).length, 4);
  assert.equal(filterPosts(POSTS, {}).length, 4);
});

test('la búsqueda ignora acentos y mayúsculas', () => {
  assert.deepEqual(slugs(filterPosts(POSTS, { query: 'ALTAIR' })), ['altair']);
  assert.deepEqual(slugs(filterPosts(POSTS, { query: 'caida' })), ['altair']);
});

test('la búsqueda mira tags, juego y categoría', () => {
  assert.deepEqual(slugs(filterPosts(POSTS, { query: 'trauma' })), ['ezio']);
  assert.deepEqual(slugs(filterPosts(POSTS, { query: 'celeste' })), ['gamer']);
});

test('chip de saga, de psicología y de cultura', () => {
  assert.deepEqual(slugs(filterPosts(POSTS, { chip: 'assassins-creed' })), ['altair', 'ezio']);
  assert.deepEqual(slugs(filterPosts(POSTS, { chip: 'psicologia' })), ['altair', 'ezio']);
  assert.deepEqual(slugs(filterPosts(POSTS, { chip: 'cultura-gamer' })), ['gamer']);
});

test('chip desconocido se comporta como TODAS', () => {
  assert.equal(filterPosts(POSTS, { chip: 'nada' }).length, 4);
});

test('chip + búsqueda sin coincidencias: lista vacía', () => {
  assert.deepEqual(filterPosts(POSTS, { chip: 'psicologia', query: 'dark souls' }), []);
});

test('filtro por tag exacto (sin acentos)', () => {
  assert.deepEqual(slugs(filterPosts(POSTS, { tag: 'identidad' })), ['connor']);
  assert.deepEqual(filterPosts(POSTS, { tag: 'no-existe' }), []);
});

test('contador de resultados', () => {
  assert.equal(resultsLabel(4), '4 análisis');
  assert.equal(resultsLabel(0), '0 análisis');
});

test('un tag que coincide con un chip activa ese chip', () => {
  assert.equal(chipFromTag('Psicología'), 'psicologia');
  assert.equal(chipFromTag('assassins-creed'), 'assassins-creed');
  assert.equal(chipFromTag('ego'), null);
});

test('abrebocas se detecta por tag', () => {
  assert.equal(isTeaser(POSTS[3]), true);
  assert.equal(isTeaser(POSTS[0]), false);
  assert.equal(isTeaser({}), false);
});

test('normalizeText tolera null', () => {
  assert.equal(normalizeText(null), '');
  assert.equal(normalizeText('  Íñigo '), 'inigo');
});
