import Image from 'next/image';
import Link from 'next/link';
import { getSettings } from '@/lib/settings';

// Pie del sitio (mockup v4), alineado al mismo contenedor .wrap que la cabecera.
// Los enlaces sociales salen de Ajustes del admin; sin enlace, apuntan a /comunidad.
const EXPLORE = [
  { href: '/', label: 'Inicio' },
  { href: '/blog', label: 'Análisis' },
  { href: '/media', label: 'Podcast' },
  { href: '/merch', label: 'La Forja (tienda)' },
];

const SOCIAL = [
  { key: 'twitch', label: 'Twitch', icon: 'icono-twitch-96' },
  { key: 'discord', label: 'Discord', icon: 'icono-discord-96' },
  { key: 'instagram', label: 'Instagram @psiquenpixel', icon: 'icono-instagram-96' },
];

function externalProps(href) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

function SocialLink({ item, href }) {
  return (
    <li>
      <a className="flink" href={href} {...externalProps(href)}>
        <Image className="flink-ico" src={`/brand/${item.icon}.webp`} width={96} height={96} alt="" unoptimized />
        {item.label}
      </a>
    </li>
  );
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
              {SOCIAL.map((item) => (
                <SocialLink key={item.key} item={item} href={social[item.key] || '/comunidad'} />
              ))}
              <li>
                <a href={kofi} {...externalProps(kofi)}>
                  Ko-fi
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="copyright">
          <span>© 2026 Psique &apos;n&apos; Pixel — Las Mazmorras de la Mente</span>
          <span>@psiquenpixel</span>
        </div>
      </div>
    </footer>
  );
}
