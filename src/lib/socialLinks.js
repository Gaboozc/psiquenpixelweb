// Enlaces a redes sociales (footer y /comunidad) con los botones pixel originales.
// Lógica pura: los href salen de Ajustes (settings.social); si no hay URL válida,
// caen a /comunidad como ruta interna (sin pestaña nueva).

export const SOCIAL_FALLBACK = '/comunidad';

export const SOCIAL_NETWORKS = [
  { id: 'youtube', label: 'YouTube', ariaLabel: 'Síguenos en YouTube', icon: '/brand/social-youtube' },
  { id: 'discord', label: 'Discord', ariaLabel: 'Únete a nuestro Discord', icon: '/brand/social-discord' },
  { id: 'spotify', label: 'Spotify', ariaLabel: 'Escúchanos en Spotify', icon: '/brand/social-spotify' },
  { id: 'instagram', label: 'Instagram', ariaLabel: 'Síguenos en Instagram', icon: '/brand/social-instagram' },
  { id: 'twitch', label: 'Twitch', ariaLabel: 'Síguenos en Twitch', icon: '/brand/social-twitch' },
];

// Grupos originales del footer: cada uno dentro de su marco de piedra.
export const FOOTER_SOCIAL_GROUPS = [
  ['youtube', 'discord', 'spotify'],
  ['instagram', 'twitch'],
];

const EXTERNAL = /^https?:\/\/\S+$/i;
const INTERNAL = /^\/(?!\/)\S*$/;

// { href, external } para un valor de Ajustes.
export function resolveSocialLink(value) {
  const url = typeof value === 'string' ? value.trim() : '';
  if (EXTERNAL.test(url)) return { href: url, external: true };
  if (INTERNAL.test(url)) return { href: url, external: false };
  return { href: SOCIAL_FALLBACK, external: false };
}

// { youtube: { href, external }, ... } para las 5 redes.
export function socialLinks(social) {
  const source = social ?? {};
  return Object.fromEntries(SOCIAL_NETWORKS.map((n) => [n.id, resolveSocialLink(source[n.id])]));
}
