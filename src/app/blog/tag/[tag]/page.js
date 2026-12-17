import BlogListing from '@/components/blog/BlogListing';
import { getAllPosts } from '@/lib/posts';
import { getPublishedSagas } from '@/lib/sagas';
import { chipFromTag } from '@/lib/blogFilters';

// /blog/tag/<tag>: el mismo listado, prefiltrado. Si el tag coincide con un chip
// (assassins-creed, psicologia, cultura-gamer) se activa ese chip; si no, filtra
// por tag exacto. Un tag desconocido muestra "Sin resultados", nunca 404.
export const revalidate = 60;

function decodeTag(raw) {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export async function generateMetadata({ params }) {
  const tag = decodeTag((await params).tag);
  return { title: `Análisis · #${tag}`, alternates: { canonical: `/blog/tag/${encodeURIComponent(tag)}` } };
}

export default async function TagPage({ params }) {
  const tag = decodeTag((await params).tag);
  const chip = chipFromTag(tag);
  const posts = await getAllPosts();
  const sagas = await getPublishedSagas(posts);

  return (
    <BlogListing
      eyebrow="Bitácora de la mazmorra"
      title={`Análisis · #${tag}`}
      intro="Análisis filtrados por etiqueta. Usa los chips o el buscador para cambiar el filtro."
      posts={posts}
      sagas={sagas}
      initialChip={chip ?? 'todas'}
      tag={chip ? '' : tag}
    />
  );
}
