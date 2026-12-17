import Image from 'next/image';
import Link from 'next/link';
import ArticleCard, { FALLBACK_COVER } from '@/components/blog/ArticleCard';
import NewsletterForm from '@/components/newsletter/NewsletterForm';
import { formatReadingTime } from '@/lib/readingFormat';

// Secciones de la home (mockup v4). Componentes de servidor sin estado.
export function SectionHead({ eyebrow, title, id, more, children }) {
  return (
    <div className="section-head">
      <div className="titles">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
        {children}
      </div>
      {more && (
        <Link className="more" href={more.href}>
          {more.label}
        </Link>
      )}
    </div>
  );
}

function FeaturedBadges({ post }) {
  return (
    <div className="badges">
      {post.game && <span className="badge">{post.game.toUpperCase()}</span>}
      {post.category && <span className="badge badge-orange">{post.category.toUpperCase()}</span>}
    </div>
  );
}

export function FeaturedAnalysis({ post }) {
  if (!post) return null;
  return (
    <article className="featured frame corner" data-reveal>
      <div className="cover">
        <span className="badge badge-orange week-tag">★ DESTACADO</span>
        <Image src={post.coverImage || FALLBACK_COVER} width={960} height={540} alt="" sizes="(min-width: 768px) 55vw, 100vw" />
      </div>
      <div className="body">
        <FeaturedBadges post={post} />
        <h3>{post.title}</h3>
        {post.excerpt && <p>{post.excerpt}</p>}
        <div className="meta">
          <span>Por Gabe</span>
          <span aria-hidden="true">·</span>
          <span>{formatReadingTime(post.readingTime)}</span>
        </div>
        <Link className="btn btn-primary" href={`/blog/${post.slug}`}>
          LEER ANÁLISIS
        </Link>
      </div>
    </article>
  );
}

export function LatestGrid({ posts }) {
  if (posts.length === 0) {
    return <p className="muted">El héroe está forjando el contenido. Vuelve pronto.</p>;
  }
  return (
    <div className="grid-cards">
      {posts.map((post) => (
        <ArticleCard key={post.slug} {...post} />
      ))}
    </div>
  );
}

export function PodcastBlock({ spotify, youtube }) {
  return (
    <div className="podcast frame corner" data-reveal>
      <div className="art">
        <Image src="/brand/pnp-escudo-640.webp" width={640} height={347} alt="Escudo de Psique 'n' Pixel" unoptimized />
      </div>
      <div>
        <p className="eyebrow">Podcast</p>
        <h2 id="pod" className="podcast-title">
          Las mazmorras de la mente
        </h2>
        <p className="lead">
          La versión hablada de cada análisis: conversación, psicología y cultura gamer. Nuevos episodios junto a cada
          publicación.
        </p>
        <div className="episode">
          <span className="badge badge-soon">PRÓXIMAMENTE</span>
          <div>
            <b>Ep. 01 · Altaïr y la caída del ego</b>
            <small>Formato web + podcast · Próximamente</small>
          </div>
        </div>
        <div className="platforms platforms-img">
          <a className="plat" href={spotify || '/media'} aria-label={spotify ? 'Spotify' : 'Spotify (próximamente)'}>
            <Image src="/brand/social-spotify-480.webp" width={480} height={154} alt="" unoptimized />
          </a>
          <a className="plat" href={youtube || '/media'} aria-label={youtube ? 'YouTube' : 'YouTube (próximamente)'}>
            <Image src="/brand/social-youtube-480.webp" width={480} height={172} alt="" unoptimized />
          </a>
        </div>
      </div>
    </div>
  );
}

function SocialCard({ href, icon, title, text, status }) {
  return (
    <a className="frame" href={href}>
      {icon ? (
        <Image className="soc-img" src={`/brand/${icon}.webp`} width={96} height={96} alt="" unoptimized />
      ) : (
        <span className="soc-kofi" aria-hidden="true">♥</span>
      )}
      <span className="soc-txt">
        <b>{title}</b>
        <small>{text}</small>
      </span>
      {status && <span className="status">{status}</span>}
    </a>
  );
}

export function CommunityBlock({ social, support }) {
  return (
    <div className="wrap community">
      <div className="news frame corner" data-reveal>
        <p className="eyebrow">Pergaminos de la mazmorra</p>
        <h2 id="news-t">¡Suscríbete, héroe!</h2>
        <p>Recibe los análisis más profundos en tu correo. Sin spam, solo mazmorras.</p>
        <NewsletterForm />
      </div>
      <div className="social">
        <SocialCard href={social.twitch || '/comunidad'} icon="icono-twitch-96" title="Twitch" text="Directos y debates" status="OFFLINE" />
        <SocialCard href={social.discord || '/comunidad'} icon="icono-discord-96" title="Discord" text="Únete a la comunidad" />
        <SocialCard href={support.kofi || '/comunidad'} title="Ko-fi" text="Apoya el proyecto" />
      </div>
    </div>
  );
}
