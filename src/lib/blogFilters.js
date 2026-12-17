// Búsqueda y chips del listado /blog. Puro: seguro en cliente y servidor.

export function normalizeText(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export const BLOG_CHIPS = [
  { id: 'todas', label: 'TODAS', terms: [] },
  { id: 'assassins-creed', label: "ASSASSIN'S CREED", terms: ['assassin'] },
  { id: 'psicologia', label: 'PSICOLOGÍA', terms: ['psicologia'] },
  { id: 'cultura-gamer', label: 'CULTURA GAMER', terms: ['cultura'] },
];

function haystack(post) {
  const fields = [post.title, post.excerpt, post.game, post.category, post.sagaSlug, ...(post.tags ?? [])];
  return normalizeText(fields.join(' '));
}

function matchesChip(post, chipId) {
  const chip = BLOG_CHIPS.find((c) => c.id === chipId);
  if (!chip || chip.terms.length === 0) return true;
  const text = haystack(post);
  return chip.terms.some((t) => text.includes(t));
}

function matchesTag(post, tag) {
  if (!tag) return true;
  const needle = normalizeText(tag);
  return (post.tags ?? []).some((t) => normalizeText(t) === needle);
}

// Filtra por texto libre, chip activo y (opcional) tag exacto.
export function filterPosts(posts, { query = '', chip = 'todas', tag = '' } = {}) {
  const needle = normalizeText(query);
  return posts.filter(
    (p) => matchesChip(p, chip) && matchesTag(p, tag) && haystack(p).includes(needle),
  );
}

// "análisis" es invariable en plural.
export function resultsLabel(count) {
  return `${count} análisis`;
}

// /blog/tag/psicologia → chip "psicologia"; si no coincide, null.
export function chipFromTag(tag) {
  const needle = normalizeText(tag).replace(/\s+/g, '-');
  return BLOG_CHIPS.find((c) => c.id !== 'todas' && c.id === needle)?.id ?? null;
}

export function isTeaser(post) {
  return (post.tags ?? []).some((t) => normalizeText(t) === 'abrebocas');
}
