import { notFound } from 'next/navigation';
import Image from 'next/image';
import RelatedContent from '@/components/blog/RelatedContent';
import ArticleProgress from '@/components/blog/ArticleProgress';
import ArticleShare from '@/components/blog/ArticleShare';
import NewsletterForm from '@/components/newsletter/NewsletterForm';
import { FALLBACK_COVER } from '@/components/blog/ArticleCard';
import { Breadcrumb, ArticleHead, TocMobile, TocSide, SagaNavigation } from '@/components/blog/ArticleParts';
import { getPostBySlug, getAllPosts, getRelatedPosts } from '@/lib/posts';
import { adjacentOf } from '@/lib/articles';
import { getSagaContext } from '@/lib/sagas';
import { sagaNeighbors } from '@/lib/sagaOrder';

const SITE = 'https://psiquenpixel.com';

// Regenerate at most once a minute so edits made outside the admin show up too
// (admin saves also revalidate on demand).
export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: 'Análisis no encontrado' };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      tags: post.tags,
      // OG image provided by the generated blog/[slug]/opengraph-image.js
    },
  };
}

// Dentro de una saga: ANTERIOR/SIGUIENTE EN LA SAGA (Supabase o, si no responde,
// el orden de saga de la lista). Fuera de saga: por fecha.
async function navigationFor(post, all) {
  const ctx = await getSagaContext(post);
  if (ctx) return { prev: ctx.prev, next: ctx.next, inSaga: true };
  const saga = sagaNeighbors(all, post.slug);
  if (post.sagaSlug && (saga.prev || saga.next)) return { ...saga, inSaga: true };
  return { ...adjacentOf(all, post.slug), inSaga: false };
}

function relatedFor(post, related, all) {
  const extra = all.filter((p) => p.slug !== post.slug && !related.some((r) => r.slug === p.slug));
  return [...related, ...extra].slice(0, 3);
}

function jsonLdFor(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Person', name: 'Gabriel Zavarse' },
    publisher: { '@type': 'Organization', name: "Psique 'n' Pixel" },
    image: post.coverImage ? new URL(post.coverImage, SITE).href : `${SITE}/blog/${post.slug}/opengraph-image`,
    mainEntityOfPage: `${SITE}/blog/${post.slug}`,
    keywords: (post.tags ?? []).join(', '),
  };
}

function ArticleNewsletter() {
  return (
    <section className="section section-bottom" aria-labelledby="news2">
      <div className="news frame corner">
        <p className="eyebrow">Pergaminos de la mazmorra</p>
        <h2 id="news2">¿Te quedaste con ganas de más?</h2>
        <p>Suscríbete y recibe el próximo análisis, con su episodio del podcast. Sin spam, solo mazmorras.</p>
        <NewsletterForm />
      </div>
    </section>
  );
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const [all, related] = await Promise.all([getAllPosts(), getRelatedPosts(slug, 3)]);
  const nav = await navigationFor(post, all);
  const h2s = (post.headings ?? []).filter((h) => h.level === 2);

  return (
    <div className="rd">
      {/* JSON-LD: datos propios serializados, no HTML de usuario. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFor(post)).replace(/</g, '\\u003c') }} />
      <div className="read-progress" role="progressbar" aria-label="Progreso de lectura" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} data-progress>
        <i data-progress-bar />
      </div>
      <ArticleProgress />
      <div className="wrap">
        <Breadcrumb post={post} />
        <ArticleHead post={post} />
        <div className="article-layout">
          <article>
            <figure className="article-cover">
              <div className="frameimg">
                <Image src={post.coverImage || FALLBACK_COVER} width={960} height={540} alt="" priority sizes="(min-width: 1024px) 820px, 100vw" />
              </div>
            </figure>
            <p className="notice">
              <b>Aviso:</b> divulgación cultural y psicológica sobre un personaje de ficción. No es consejo clínico ni sustituye la
              ayuda de un profesional de salud mental.
            </p>
            <TocMobile headings={h2s} />
            {/* Cuerpo: HTML del editor visual del admin (solo usuarios autenticados lo escriben). */}
            <div className="article-prose" dangerouslySetInnerHTML={{ __html: post.content }} />
            <ArticleShare title={post.title} url={`${SITE}/blog/${post.slug}`} />
            <SagaNavigation {...nav} />
          </article>
          <TocSide headings={h2s} />
        </div>
        <RelatedContent items={relatedFor(post, related, all)} />
        <ArticleNewsletter />
      </div>
    </div>
  );
}
