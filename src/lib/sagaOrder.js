// Orden y etiquetas de saga para tarjetas y navegación ANTERIOR/SIGUIENTE.
// Puro (sin framework ni BD): seguro en cliente y servidor.

const SHORT_GAME_PREFIXES = [{ pattern: /^assassin['’]s creed\b/i, short: 'AC' }];
const MAX_CHARACTER_LENGTH = 24;

function compareSagaPosts(a, b) {
  return (
    Number(Boolean(b.sagaIntro)) - Number(Boolean(a.sagaIntro)) ||
    (a.sagaOrder ?? 0) - (b.sagaOrder ?? 0) ||
    new Date(a.date) - new Date(b.date)
  );
}

// Partes de una saga en orden de lectura: intro, luego sagaOrder, luego fecha.
export function orderSaga(list, sagaSlug) {
  return list.filter((p) => p.sagaSlug === sagaSlug).sort(compareSagaPosts);
}

// { prev, next } dentro de la saga del post (null en los extremos o sin saga).
export function sagaNeighbors(list, slug) {
  const current = list.find((p) => p.slug === slug);
  if (!current?.sagaSlug) return { prev: null, next: null };
  const ordered = orderSaga(list, current.sagaSlug);
  const idx = ordered.findIndex((p) => p.slug === slug);
  return { prev: ordered[idx - 1] ?? null, next: ordered[idx + 1] ?? null };
}

// "Assassin's Creed II" → "AC II"; otros juegos, en mayúsculas.
export function shortGameLabel(game) {
  const name = String(game ?? '').trim();
  const known = SHORT_GAME_PREFIXES.find(({ pattern }) => pattern.test(name));
  return known ? name.replace(known.pattern, known.short).trim() : name.toUpperCase();
}

function characterOf(title) {
  const [lead, rest] = String(title ?? '').split(':');
  return rest !== undefined && lead.trim().length <= MAX_CHARACTER_LENGTH ? lead.trim() : '';
}

// "AC I · ALTAÏR" (juego corto · personaje del título "Altaïr: …").
export function cardBadge(post) {
  return [shortGameLabel(post.game), characterOf(post.title)].filter(Boolean).join(' · ').toUpperCase();
}

// Subtítulo del enlace de saga: "Introducción", "AC II" o "Parte N".
export function sagaStepLabel(post) {
  if (post.sagaIntro) return 'Introducción';
  return shortGameLabel(post.game) || `Parte ${post.sagaOrder}`;
}
