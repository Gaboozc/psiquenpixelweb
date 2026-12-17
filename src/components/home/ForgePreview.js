// Vista previa de La Forja (tienda) con camisetas ilustradas en pixel art.
// Si el catálogo del admin tiene productos, se muestran esos; si no, la demo.
const SHIRT_COLORS = [
  { body: '#1b1530', accent: '#8b5cf6' },
  { body: '#221710', accent: '#EE924C' },
  { body: '#151226', accent: '#c4b5fd' },
  { body: '#1d1420', accent: '#EE924C' },
];

const DEMO_PRODUCTS = [
  { id: 'escudo', name: 'Camiseta Escudo PnP' },
  { id: 'mascaras', name: 'Camiseta Máscaras' },
  { id: 'mazmorra', name: 'Camiseta Mazmorra' },
  { id: 'antorcha', name: 'Camiseta Antorcha' },
];

function PixelShirt({ body, accent }) {
  return (
    <svg className="shirt" viewBox="0 0 120 120" role="img" aria-label="Camiseta ilustrada en pixel art">
      <g shapeRendering="crispEdges">
        <path d="M40 14h12c0 7 16 7 16 0h12l26 14-10 18-10-5v65H34V41l-10 5-10-18z" fill={body} stroke="#0a0a12" strokeWidth="3" />
        <path d="M52 14c0 7 16 7 16 0" fill="none" stroke={accent} strokeWidth="3" />
        <rect x="46" y="52" width="28" height="22" fill={accent} />
        <rect x="52" y="58" width="6" height="6" fill="#0a0a12" />
        <rect x="63" y="58" width="6" height="6" fill="#0a0a12" />
        <rect x="52" y="68" width="17" height="3" fill="#0a0a12" />
      </g>
    </svg>
  );
}

function productLine(product) {
  if (product.price) return `$${product.price} · ${(product.sizes ?? []).join(' ') || 'Tallas por confirmar'}`;
  return 'Negro navy · Tallas S–XXL';
}

function ProductTile({ product, index, demo }) {
  return (
    <article className="product frame" data-reveal>
      <div className="pimg">
        <PixelShirt {...SHIRT_COLORS[index % SHIRT_COLORS.length]} />
        {demo && <span className="badge badge-soon product-soon">PRÓXIMAMENTE</span>}
      </div>
      <div className="pbody">
        <b>{product.name}</b>
        <small>{productLine(product)}</small>
      </div>
    </article>
  );
}

export default function ForgePreview({ products = [] }) {
  const demo = products.length === 0;
  const items = demo ? DEMO_PRODUCTS : products.slice(0, 4);
  return (
    <>
      {demo && (
        <p className="demo-note">
          <span aria-hidden="true">⚠</span>
          <span>
            <b>Modo demo:</b> la tienda todavía no vende. Precios y tallas por confirmar.
          </span>
        </p>
      )}
      <div className="products">
        {items.map((p, i) => (
          <ProductTile key={p.id ?? p.name} product={p} index={i} demo={demo} />
        ))}
      </div>
    </>
  );
}
