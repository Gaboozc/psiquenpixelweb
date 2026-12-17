import ArticleCard from '@/components/blog/ArticleCard';
import { SectionHead } from '@/components/home/HomeSections';

// "Sigue bajando · Relacionados" (mockup v4), tarjetas compactas.
export default function RelatedContent({ items = [] }) {
  if (items.length === 0) return null;
  return (
    <section className="related" aria-labelledby="rel-t">
      <SectionHead eyebrow="Sigue bajando" title="Relacionados" id="rel-t" />
      <div className="grid-cards">
        {items.map((item) => (
          <ArticleCard key={item.slug} compact {...item} />
        ))}
      </div>
    </section>
  );
}
