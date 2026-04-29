import Hero from '@/components/Hero';
import QuienesSomos from '@/components/QuienesSomos';
import Galeria from '@/components/Galeria';
import Carta from '@/components/Carta';
import Ubicacion from '@/components/Ubicacion';
import Resenas from '@/components/Resenas';

export default function Home() {
  return (
    <>
      <Hero />
      <QuienesSomos />
      <Galeria />
      <Carta />
      <Ubicacion />
      <Resenas />
    </>
  );
}
