import { Press_Start_2P, Cinzel, Inter } from 'next/font/google';
import './globals.css';
import './redesign.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StyledComponentsRegistry from '@/lib/StyledComponentsRegistry';
import { CartProvider } from '@/context/CartContext';
import { Analytics } from '@vercel/analytics/next';
import MotionProvider from '@/components/motion/MotionProvider';

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-press-start',
  display: 'swap',
});

const cinzel = Cinzel({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cinzel-nf',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: {
    default: "Psique 'n' Pixel",
    template: "%s | Psique 'n' Pixel",
  },
  description:
    "Las Mazmorras de la Mente — Análisis psicológico, narrativo y cultural de videojuegos",
  metadataBase: new URL('https://psiquenpixel.com'),
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://psiquenpixel.com',
    siteName: "Psique 'n' Pixel",
    title: "Psique 'n' Pixel — Las Mazmorras de la Mente",
    description:
      "Análisis psicológico, narrativo y cultural de videojuegos. Exploramos las profundidades de la mente a través de los mundos digitales.",
    // OG image is provided by the generated src/app/opengraph-image.js
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/brand/favicon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/brand/apple-touch-icon-180-fondo.png',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Psique 'n' Pixel",
    description: 'Las Mazmorras de la Mente — Análisis de videojuegos',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`dark ${pressStart2P.variable} ${cinzel.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col text-brand-text antialiased">
        <StyledComponentsRegistry>
          <CartProvider>
            <a className="skip" href="#contenido">
              Saltar al contenido
            </a>
            <Navbar />
            <main id="contenido" className="flex-1">
              {children}
            </main>
            <Footer />
          </CartProvider>
        </StyledComponentsRegistry>
        <MotionProvider />
        <Analytics />
      </body>
    </html>
  );
}
