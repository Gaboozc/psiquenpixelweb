import Image from 'next/image';
import Link from 'next/link';
import HeroVideo from '@/components/home/HeroVideo';

// Hero de la home (mockup v4): poster inmediato + video ligero en todos los
// dispositivos, <h1> real y alto en svh. Los CTA vienen del admin (Home).
function HeroCta({ cta, index }) {
  const className = index === 0 ? 'btn btn-primary' : 'btn btn-secondary';
  return (
    <Link className={className} href={cta.href}>
      {cta.label}
    </Link>
  );
}

export default function HeroSection({ ctas = [], videoUrl = '' }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg mobile" aria-hidden="true" />
      <div className="hero-bg desktop" aria-hidden="true" />
      <HeroVideo videoUrl={videoUrl} />
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-inner">
        <Image
          className="hero-logo"
          src="/brand/pnp-logo-800.webp"
          width={800}
          height={565}
          alt="Escudo de Psique 'n' Pixel con las máscaras de la comedia y la tragedia"
          unoptimized
          priority
        />
        <div className="hero-copy">
          <p className="eyebrow">Análisis psicológico y cultural</p>
          <h1 id="hero-title">Las mazmorras de la mente</h1>
          <p className="lead">
            Exploramos lo que los videojuegos dicen de nosotros: ego, trauma, ira, identidad y memoria, personaje a
            personaje.
          </p>
          <div className="btn-row">
            {ctas.slice(0, 2).map((cta, i) => (
              <HeroCta key={cta.href} cta={cta} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
