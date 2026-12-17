import Link from 'next/link';
import BlogExplorer from '@/components/blog/BlogExplorer';

// Cuerpo compartido de /blog y /blog/tag/[tag] (mockup v4).
function SagaStrip({ sagas }) {
  const saga = sagas[0];
  const href = saga ? `/blog/saga/${saga.slug}` : '/blog/tag/assassins-creed';
  return (
    <div className="saga-strip">
      <div className="saga-card frame corner" data-reveal>
        <span className="badge">SAGA</span>
        <h3>{saga?.title ?? "Assassin's Creed · etapa Desmond"}</h3>
        <p className="muted saga-text">
          {saga?.description || 'De Altaïr a Desmond: ego, ira, memoria heredada e identidad. Sigue la saga en orden.'}
        </p>
        <Link className="btn btn-ghost" href={href}>
          VER SAGA
        </Link>
      </div>
      <div className="saga-card frame corner" data-reveal>
        <span className="badge badge-orange">NEWSLETTER</span>
        <h3>Pergaminos de la mazmorra</h3>
        <p className="muted saga-text">Un análisis nuevo en tu correo cuando se publique. Sin spam, solo mazmorras.</p>
        <Link className="btn btn-primary" href="/#comunidad">
          SUSCRIBIRME
        </Link>
      </div>
    </div>
  );
}

function NoContent() {
  return (
    <div className="empty frame corner" role="status">
      <span className="empty-ico" aria-hidden="true">▓</span>
      <h3>El héroe está forjando el contenido</h3>
      <p>Todavía no hay análisis publicados. Vuelve pronto.</p>
    </div>
  );
}

export default function BlogListing({ eyebrow, title, intro, posts, sagas = [], initialChip, tag }) {
  return (
    <div className="rd">
      <section className="page-hero" aria-labelledby="blog-title">
        <div className="wrap">
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="blog-title">{title}</h1>
          <p>{intro}</p>
        </div>
      </section>
      <div className="wrap blog-body">
        {posts.length === 0 ? <NoContent /> : <BlogExplorer posts={posts} initialChip={initialChip} tag={tag} />}
        <SagaStrip sagas={sagas} />
      </div>
    </div>
  );
}
