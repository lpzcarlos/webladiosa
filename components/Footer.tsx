import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="w-full bg-sand text-espresso/70 py-6 md:py-8 border-t border-espresso/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center">

        {/* Logo */}
        <Link href="/" className="hover:opacity-80 transition-opacity mb-8 md:mb-12 mt-4 md:mt-6 block scale-[3] md:scale-[3.5]">
          <Image
            src="/images/logopequeno.png"
            alt="Logo Sesimbra"
            width={320}
            height={100}
            className="object-contain h-16 md:h-20 w-auto"
          />
        </Link>

        {/* Nav Links */}
        <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-6">
          <a href="/#hero" className="font-sans text-[12px] hover:text-espresso transition-colors">Inicio</a>
          <a href="/#nosotros" className="font-sans text-[12px] hover:text-espresso transition-colors">Nosotros</a>
          <a href="/#carta" className="font-sans text-[12px] hover:text-espresso transition-colors">Carta</a>
          <a href="/#galeria" className="font-sans text-[12px] hover:text-espresso transition-colors">Galería</a>
          <a href="/#ubicacion" className="font-sans text-[12px] hover:text-espresso transition-colors">Dónde estamos</a>
        </nav>

        {/* Legal Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5 mb-6 font-sans text-[11px]">
          <Link href="/privacidad" className="hover:text-espresso transition-colors">Política de privacidad</Link>
          <span>·</span>
          <Link href="/aviso-legal" className="hover:text-espresso transition-colors">Aviso legal</Link>
          <span>·</span>
          <Link href="/cookies" className="hover:text-espresso transition-colors">Política de cookies</Link>
        </div>

        {/* Social */}
        <a
          href="https://instagram.com/sesimbra_coffee"
          target="_blank"
          rel="noopener noreferrer"
          className="text-espresso/60 hover:text-espresso transition-colors mb-6"
          aria-label="Instagram de Sesimbra & Coffee"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
        </a>

        {/* Copyright */}
        <p className="font-sans text-[10px] text-espresso/50">
          © {new Date().getFullYear()} Sesimbra & Coffee. Todos los derechos reservados.
        </p>

      </div>
    </footer>
  );
}
