'use client';

import { useState } from 'react';
import ArticleCard from '@/components/blog/ArticleCard';
import { BLOG_CHIPS, filterPosts, resultsLabel } from '@/lib/blogFilters';

// Listado /blog (mockup v4): BUSCAR visible antes de los chips en móvil,
// contador con aria-live y estado "Sin resultados" con salida clara.
function SearchBox({ query, onChange }) {
  return (
    <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
      <label className="search-label" htmlFor="q">
        BUSCAR
      </label>
      <input id="q" type="search" placeholder="Buscar análisis…" value={query} onChange={(e) => onChange(e.target.value)} />
    </form>
  );
}

function Chips({ active, onSelect }) {
  return (
    <div className="chips" role="group" aria-label="Filtrar por saga o tema">
      {BLOG_CHIPS.map((c) => (
        <button key={c.id} className="chip" type="button" aria-pressed={active === c.id} onClick={() => onSelect(c.id)}>
          {c.label}
        </button>
      ))}
    </div>
  );
}

function chipLabel(id) {
  return BLOG_CHIPS.find((c) => c.id === id && id !== 'todas')?.label;
}

function EmptyResults({ query, chip, onReset, onClear }) {
  const topic = chipLabel(chip);
  return (
    <div className="empty frame corner" role="status">
      <span className="empty-ico" aria-hidden="true">?</span>
      <h3>{query ? `Sin resultados para «${query}»` : 'Sin resultados'}</h3>
      <p>
        No encontramos análisis{topic ? ` de ${topic.toLowerCase()}` : ''} que coincidan con tu búsqueda. Prueba con otra
        palabra o vuelve a ver todos los análisis.
      </p>
      <div className="btn-row">
        <button className="btn btn-primary" type="button" onClick={onReset}>
          VER TODAS
        </button>
        {query && (
          <button className="btn btn-ghost" type="button" onClick={onClear}>
            LIMPIAR BÚSQUEDA
          </button>
        )}
      </div>
    </div>
  );
}

export default function BlogExplorer({ posts, initialChip = 'todas', tag = '' }) {
  const [query, setQuery] = useState('');
  const [chip, setChip] = useState(initialChip);
  const [activeTag, setActiveTag] = useState(tag);
  const visible = filterPosts(posts, { query, chip, tag: activeTag });
  const reset = () => {
    setQuery('');
    setChip('todas');
    setActiveTag('');
  };

  return (
    <>
      <div className="filters">
        <SearchBox query={query} onChange={setQuery} />
        <Chips active={chip} onSelect={setChip} />
      </div>
      <p className="results-bar">
        <span aria-live="polite">{resultsLabel(visible.length)}</span>
        <span>Orden: más recientes</span>
      </p>
      {visible.length === 0 ? (
        <EmptyResults query={query} chip={chip} onReset={reset} onClear={() => setQuery('')} />
      ) : (
        <div className="grid-cards four">
          {visible.map((post) => (
            <ArticleCard key={post.slug} {...post} />
          ))}
        </div>
      )}
    </>
  );
}
