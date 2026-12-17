import BlogListing from '@/components/blog/BlogListing';
import { getAllPosts } from '@/lib/posts';
import { getPublishedSagas } from '@/lib/sagas';

export const metadata = {
  title: 'Análisis',
  description: 'Psicología, narrativa y cultura a través de los videojuegos. Cada personaje, una mazmorra distinta de la mente.',
  alternates: { canonical: '/blog' },
};

// Regenerate at most once a minute so edits made outside the admin show up too
// (admin saves also revalidate on demand).
export const revalidate = 60;

export default async function PostsPage() {
  const posts = await getAllPosts();
  const sagas = await getPublishedSagas(posts);

  return (
    <BlogListing
      eyebrow="Bitácora de la mazmorra"
      title="Análisis"
      intro="Psicología, narrativa y cultura a través de los videojuegos. Cada personaje, una mazmorra distinta de la mente."
      posts={posts}
      sagas={sagas}
    />
  );
}
