import Image from 'next/image';
import Link from 'next/link';
import { getSettings } from '@/lib/settings';
import { FooterSocialFrames } from '@/components/social/SocialPixel';

// Pie del sitio (mockup v4), alineado al mismo contenedor .wrap que la cabecera.
// Debajo, los botones pixel originales de redes dentro de sus dos marcos de
// piedra (YouTube/Discord/Spotify e Instagram/Twitch). Los enlaces salen de
// Ajustes del admin; sin enlace, apuntan a /comunidad.
const EXPLORE = [
  { href: '/', label: 'Inicio' },
  { href: '/blog', label: 'Análisis' },
  { href: '/media', label: 'Podcast' },
  { href: '/merch', label: 'La Forja (tienda)' },
];

function externalProps(href) {
  return /^https?:\/\//i.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

export default async function Footer() {
  const { social, support } = await getSettings();
  const kofi = support.kofi || '/comunidad';

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image
              src="/brand/pnp-letrero-footer-640.webp"
              width={640}
              height={335}
              alt="Psique 'n' Pixel — Las Mazmorras de la Mente"
              unoptimized
            />
            <p>
              Análisis psicológico, narrativo y cultural de videojuegos. Bajamos a las mazmorras de la mente, un
              juego a la vez.
            </p>
          </div>
          <nav aria-label="Explorar">
            <h2>EXPLORAR</h2>
            <ul>
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Comunidad">
            <h2>COMUNIDAD</h2>
            <ul>
              <li>
                <Link href="/comunidad">Únete a la comunidad</Link>
              </li>
              <li>
                <a href={kofi} {...externalProps(kofi)}>
                  Ko-fi
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <FooterSocialFrames social={social} />
        <div className="copyright">
          <span>© 2026 Psique &apos;n&apos; Pixel — Las Mazmorras de la Mente</span>
          <span>@psiquenpixel</span>
        </div>
      </div>
    </footer>
  );
}
