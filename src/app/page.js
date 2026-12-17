import HeroSection from '@/components/home/HeroSection';
import ForgePreview from '@/components/home/ForgePreview';
import {
  SectionHead, FeaturedAnalysis, LatestGrid, PodcastBlock, CommunityBlock,
} from '@/components/home/HomeSections';
import { getAllPosts } from '@/lib/posts';
import { getProducts } from '@/lib/merch';
import { getHome } from '@/lib/home';
import { getSettings } from '@/lib/settings';
import { readContent } from '@/lib/siteContent';

// Render per-request so admin edits (hero, banners, links) apply live.
export const dynamic = 'force-dynamic';

// Mazmorra de la semana fijada en /admin/mazmorra; si no hay, el más reciente.
function pickFeatured(pinned, posts) {
  const match = pinned?.slug && posts.find((p) => p.slug === pinned.slug);
  return match || posts[0] || null;
}

export default async function Home() {
  const [posts, products, home, settings, pinned] = await Promise.all([
    getAllPosts({ limit: 6 }),
    getProducts(),
    getHome(),
    getSettings(),
    readContent('mazmorra'),
  ]);
  const featured = pickFeatured(pinned, posts);
  const latest = posts.filter((p) => p.slug !== featured?.slug).slice(0, 3);

  return (
    <div className="rd">
      <HeroSection ctas={home.hero.ctas} videoUrl={home.hero.videoUrl} />

      <section className="section" aria-labelledby="semana">
        <div className="wrap">
          <SectionHead eyebrow="Mazmorra de la semana" title="Análisis destacado" id="semana" />
          <FeaturedAnalysis post={featured} />
        </div>
      </section>

      <section className="section section-tight" aria-labelledby="ultimos">
        <div className="wrap">
          <SectionHead eyebrow="Saga Assassin's Creed" title="Últimos análisis" id="ultimos" more={{ href: '/blog', label: 'VER TODOS →' }} />
          <LatestGrid posts={latest} />
        </div>
      </section>

      <section className="section section-tight" id="podcast" aria-labelledby="pod">
        <div className="wrap">
          <PodcastBlock spotify={settings.social.spotify} youtube={settings.social.youtube} />
        </div>
      </section>

      <section className="section section-tight" id="forja" aria-labelledby="forja-t">
        <div className="wrap">
          <SectionHead eyebrow="Tienda" title="La Forja" id="forja-t" more={{ href: '/merch', label: 'VER CATÁLOGO →' }}>
            <p>Camisetas para héroes que bajan a la mazmorra. Vista previa del catálogo.</p>
          </SectionHead>
          <ForgePreview products={products} />
        </div>
      </section>

      <section className="section section-tight" id="comunidad" aria-labelledby="news-t">
        <CommunityBlock social={settings.social} support={settings.support} />
      </section>
    </div>
  );
}
