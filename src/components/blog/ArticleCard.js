import Image from 'next/image';
import Link from 'next/link';
import { cardBadge } from '@/lib/sagaOrder';
import { formatReadingTime } from '@/lib/readingFormat';
import { isTeaser } from '@/lib/blogFilters';

// Tarjeta de análisis (mockup v4). Hover solo con puntero fino (CSS), foco
// naranja y estado pulsado. compact: sin extracto ni "LEER" (relacionados).
export const FALLBACK_COVER = '/brand/pnp-fondo-cards-768.webp';

function CardMeta({ teaser, readingTime, category }) {
  return (
    <div className="meta">
      <span>{teaser ? 'Abrebocas' : formatReadingTime(readingTime, { short: true })}</span>
      {category && <span>{category}</span>}
    </div>
  );
}

export default function ArticleCard({ compact = false, ...post }) {
  const teaser = isTeaser(post);
  const badge = cardBadge(post);
  return (
    <Link className={teaser ? 'card frame card-soon' : 'card frame'} href={`/blog/${post.slug}`} data-reveal>
      <div className="thumb">
        {badge && <span className="badge">{badge}</span>}
        {teaser && <span className="badge badge-soon card-soon-tag">ABREBOCAS</span>}
        <Image src={post.coverImage || FALLBACK_COVER} width={960} height={540} alt="" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
      </div>
      <div className="cbody">
        <h3>{post.title}</h3>
        {!compact && post.excerpt && <p>{post.excerpt}</p>}
        <CardMeta teaser={teaser} readingTime={post.readingTime} category={post.category} />
        {!compact && <span className="read">{teaser ? 'VER ABREBOCAS →' : 'LEER →'}</span>}
      </div>
    </Link>
  );
}
