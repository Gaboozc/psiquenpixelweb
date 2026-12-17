import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: 'Página no encontrada', robots: { index: false } };

// 404 de la marca: mensaje claro, sin depender del color, y dos salidas.
export default function NotFound() {
  return (
    <div className="rd">
      <section className="section">
        <div className="wrap">
          <div className="empty frame corner not-found" role="status">
            <Image src="/brand/pnp-escudo-320.webp" width={320} height={173} alt="" unoptimized className="not-found-shield" />
            <p className="eyebrow">Error 404</p>
            <h1>Esta mazmorra no existe</h1>
            <p>El pasillo que buscas se derrumbó o nunca se excavó. Revisa la dirección o vuelve a terreno conocido.</p>
            <div className="btn-row">
              <Link className="btn btn-primary" href="/">
                VOLVER AL INICIO
              </Link>
              <Link className="btn btn-ghost" href="/blog">
                VER ANÁLISIS
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
