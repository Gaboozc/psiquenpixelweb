import Image from 'next/image';
import {
  SOCIAL_NETWORKS,
  FOOTER_SOCIAL_GROUPS,
  SOCIAL_FALLBACK,
  socialLinks,
} from '@/lib/socialLinks';

// Botones pixel originales de redes (assets optimizados de Rams) y el marco de
// piedra del footer. Componentes de servidor: reciben settings.social.

const BY_ID = Object.fromEntries(SOCIAL_NETWORKS.map((n) => [n.id, n]));
// Alto real de cada botón de 480 px de ancho (proporción del asset).
const HEIGHT = { youtube: 172, discord: 176, spotify: 154, instagram: 185, twitch: 172 };

function externalProps(external) {
  return external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

// Botón pixel de una red. link = { href, external } de socialLinks().
export function SocialPixelButton({ id, link, className = '' }) {
  const net = BY_ID[id];
  const fallback = !link.external && link.href === SOCIAL_FALLBACK;
  const label = fallback ? net.ariaLabel + ' (disponible en Comunidad)' : net.ariaLabel;
  return (
    <a className={('social-pixel ' + className).trim()} href={link.href} aria-label={label} {...externalProps(link.external)}>
      <Image src={net.icon + '-480.webp'} width={480} height={HEIGHT[id]} alt="" unoptimized />
    </a>
  );
}

// Marco de piedra con un grupo de botones dentro de la zona de madera.
export function StoneSocialFrame({ ids, links }) {
  return (
    <div className="stone-frame">
      <Image
        className="stone-frame-bg"
        src="/brand/pnp-marco-footer-856.webp"
        width={856}
        height={842}
        alt=""
        unoptimized
      />
      <ul className={'stone-links stone-links-' + ids.length} aria-label="Redes sociales">
        {ids.map((id) => (
          <li key={id}>
            <SocialPixelButton id={id} link={links[id]} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Footer: los dos marcos originales (YouTube/Discord/Spotify e Instagram/Twitch).
export function FooterSocialFrames({ social }) {
  const links = socialLinks(social);
  return (
    <div className="footer-stones">
      {FOOTER_SOCIAL_GROUPS.map((ids) => (
        <StoneSocialFrame key={ids[0]} ids={ids} links={links} />
      ))}
    </div>
  );
}

// Fila con las 5 redes (YouTube, Discord, Spotify, Instagram, Twitch).
export function SocialPixelRow({ social, label = 'Todas nuestras redes' }) {
  const links = socialLinks(social);
  return (
    <nav className="social-row" aria-label={label}>
      <ul>
        {SOCIAL_NETWORKS.map((n) => (
          <li key={n.id}>
            <SocialPixelButton id={n.id} link={links[n.id]} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
