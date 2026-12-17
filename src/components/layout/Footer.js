import Image from 'next/image';
import FooterSocialBox from '@/components/footer/FooterSocialBox';
import FooterPergaminos from '@/components/footer/FooterPergaminos';
import { getSettings } from '@/lib/settings';
import { readContent } from '@/lib/siteContent';

// Mazmorra de la semana: the game analysis pinned from /admin/mazmorra (or null).
const getMazmorra = () => readContent('mazmorra');

const Footer = async () => {
  const [mazmorra, settings] = await Promise.all([getMazmorra(), getSettings()]);

  return (
    <footer
      className="border-t border-brand-border mt-auto"
      style={{ backgroundImage: 'url(/brand/pnp-fondo-navbar-793.webp)', backgroundSize: '100% 100%' }}
    >
      {/* ── Main content ─────────────────────────────────────────────────── */}
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-6">

        {/*
          Mobile / tablet  → flex column, centered:
            1. Pergaminos (full width)
            2. Social box (centered)

          Desktop xl+      → flex row:
            [Copyright left] [Pergaminos center] [Social right]
        */}
        <div className="flex flex-col items-center gap-8 xl:flex-row xl:items-end xl:gap-6">

          {/* Copyright sign
              — last on mobile (order-3), first on desktop (order-1) */}
          <div className="order-3 xl:order-1 shrink-0 flex justify-center xl:justify-start self-end">
            <Image
              src="/footer-icons/footer-pnp.png"
              alt="© Psique 'n' Pixel — Todos los derechos reservados"
              width={480}
              height={120}
              sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, (max-width: 1280px) 288px, 320px"
              className="w-44 sm:w-56 lg:w-72 xl:w-80 h-auto"
            />
          </div>

          {/* Pergaminos de la Mazmorra
              — first on mobile (order-1), center on desktop (order-2) */}
          <div className="order-1 xl:order-2 w-full xl:flex-1 flex justify-center">
            <FooterPergaminos mazmorra={mazmorra} support={settings.support} />
          </div>

          {/* Social box
              — second on mobile (order-2), right on desktop (order-3) */}
          <div className="order-2 xl:order-3 shrink-0 flex justify-center xl:justify-end self-start xl:self-end">
            <FooterSocialBox links={settings.social} />
          </div>

        </div>
      </div>

      {/* ── Bottom strip ─────────────────────────────────────────────────── */}
      <div className="border-t border-brand-border/30 py-2 px-4 text-center">
        <p className="max-w-[1800px] mx-auto text-brand-border text-[9px] font-body tracking-widest">
          © 2026 PSIQUE &apos;N&apos; PIXEL — LAS MAZMORRAS DE LA MENTE
        </p>
      </div>
    </footer>
  );
};

export default Footer;
