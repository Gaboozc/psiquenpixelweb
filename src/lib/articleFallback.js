// Respaldo de datos cuando Supabase no responde.
// Producción: igual que antes (lista vacía / null ⇒ 404).
// Desarrollo (NODE_ENV === 'development'): datos de ejemplo locales, para poder
// trabajar el diseño sin credenciales. Se apagan con PNP_DEV_SAMPLES=off.
// Puro: los datos de ejemplo se inyectan (samples), así se prueba con fakes.

const SAMPLE_TABLE = 'posts';

export function devSamplesEnabled(env) {
  return env?.NODE_ENV === 'development' && env?.PNP_DEV_SAMPLES !== 'off';
}

function usableSamples({ table, env, samples }) {
  if (table !== SAMPLE_TABLE || !devSamplesEnabled(env)) return [];
  return samples.filter((p) => p.published);
}

// Publicados, más recientes primero (mismo orden que la consulta real).
export function fallbackList(input) {
  return usableSamples(input).sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function fallbackPost({ slug, ...input }) {
  return usableSamples(input).find((p) => p.slug === slug) ?? null;
}
