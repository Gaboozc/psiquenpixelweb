import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '@/lib/format';
import { formatReadingTime } from '@/lib/readingFormat';
import { sagaStepLabel } from '@/lib/sagaOrder';

// Piezas de servidor del artículo (mockup v4).
export function Breadcrumb({ post }) {
  return (
    <nav className="breadcrumb" aria-label="Migas de pan">
      <ol>
        <li><Link href="/">Inicio</Link></li>
        <li><Link href="/blog">Análisis</Link></li>
        {post.category && (
          <li><Link href={`/blog/tag/${encodeURIComponent(post.category)}`}>{post.category}</Link></li>
        )}
        <li><span aria-current="page">{post.title.split(':')[0]}</span></li>
      </ol>
    </nav>
  );
}

export function ArticleHead({ post }) {
  return (
    <header className="article-head">
      <div className="badges">
        {post.game && <span className="badge">{post.game.toUpperCase()}</span>}
        {post.category && <span className="badge badge-orange">{post.category.toUpperCase()}</span>}
      </div>
      <h1>{post.title}</h1>
      {post.excerpt && <p className="dek">{post.excerpt}</p>}
      <div className="byline">
        <span className="author">
          <span className="avatar"><Image src="/brand/pnp-escudo-96w.webp" width={96} height={52} alt="" unoptimized /></span>
          Gabe (Gabriel Zavarse)
        </span>
        {post.date && <span><time dateTime={post.date}>{formatDate(post.date)}</time></span>}
        <span>{formatReadingTime(post.readingTime)}</span>
      </div>
    </header>
  );
}

function TocLinks({ headings }) {
  return (
    <ol>
      {headings.map((h) => (
        <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>
      ))}
    </ol>
  );
}

export function TocMobile({ headings }) {
  if (headings.length === 0) return null;
  return (
    <nav className="toc toc-mobile" aria-label="Índice de contenidos" data-toc>
      <details>
        <summary>
          <span>EN ESTA MAZMORRA · {headings.length} APARTADOS</span>
          <span className="chev" aria-hidden="true"><span className="chev-closed">⌄</span><span className="chev-open">⌃</span></span>
        </summary>
        <TocLinks headings={headings} />
      </details>
    </nav>
  );
}

export function TocSide({ headings }) {
  if (headings.length === 0) return null;
  return (
    <aside className="toc-side" aria-label="Índice de contenidos" data-toc>
      <div className="toc-box">
        <h2>EN ESTA MAZMORRA</h2>
        <TocLinks headings={headings} />
        <div className="side-progress">
          Progreso de lectura · <span data-progress-text>0%</span>
          <div className="bar" aria-hidden="true"><i data-progress-bar /></div>
        </div>
      </div>
    </aside>
  );
}

function NavLink({ post, dir, inSaga, className }) {
  if (!post) return <span aria-hidden="true" />;
  const arrowed = dir === 'prev' ? `← ANTERIOR${inSaga ? ' EN LA SAGA' : ''}` : `SIGUIENTE${inSaga ? ' EN LA SAGA' : ''} →`;
  return (
    <Link className={className} href={`/blog/${post.slug}`}>
      <span className="dir">{arrowed}</span>
      {inSaga && <span className="dir-sub">{sagaStepLabel(post)}</span>}
      <b>{post.title}</b>
    </Link>
  );
}

export function SagaNavigation({ prev, next, inSaga }) {
  if (!prev && !next) return null;
  return (
    <nav className="saga-nav" aria-label={inSaga ? 'Navegación de la saga' : 'Navegación entre análisis'}>
      <NavLink post={prev} dir="prev" inSaga={inSaga} className="frame" />
      <NavLink post={next} dir="next" inSaga={inSaga} className="frame next" />
    </nav>
  );
}
