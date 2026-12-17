// Navegación principal del sitio: botones pixel originales de Rams (texto en
// inglés en la imagen) con aria-label en español. Seguro para cliente y servidor.
export const NAV_ITEMS = [
  { href: '/', label: 'Inicio', img: 'nav-inicio' },
  { href: '/blog', label: 'Análisis', img: 'nav-posts' },
  { href: '/media', label: 'Podcast', img: 'nav-media' },
  { href: '/merch', label: 'Tienda', img: 'nav-tienda' },
  { href: '/comunidad', label: 'Comunidad', img: 'nav-comunidad' },
];

// "/" solo coincide consigo misma; el resto también con sus subrutas.
export function isActivePath(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}
