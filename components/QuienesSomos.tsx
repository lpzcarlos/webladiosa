import Image from 'next/image';

export default function QuienesSomos() {
  return (
    <section id="nosotros" className="w-full bg-sand py-20 lg:py-28 border-t border-espresso/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">

          {/* Image Column */}
          <div className="w-full lg:w-[60%] order-2 lg:order-1">
            <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden bg-sand-light">
              <Image
                src="/images/quienes_somos.png"
                alt="Elaboración de tostadas artesanales en La Diosa"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Text Column */}
          <div className="w-full lg:w-[40%] order-1 lg:order-2 flex flex-col justify-center">
            <span className="font-sans text-[13px] tracking-wider uppercase text-taupe block mb-4">
              La Diosa · Coslada, Madrid
            </span>
            <h2 className="font-serif text-[32px] md:text-[40px] leading-tight text-espresso mb-6">
              Un rincón donde los buenos días duran más.
            </h2>
            <div className="font-sans text-[16px] leading-[1.6] text-espresso/90 mb-8 space-y-4">
              <p>
                En La Diosa creemos que un buen desayuno no debería tener prisa. Nacimos con la idea de crear un espacio donde cada mañana se convierte en un pequeño ritual: churros, un buen caféy una selección de platos hechos con cariño y productos de calidad.
              </p>
              <p>
                Estamos en el corazón de Coslada y llevamos desde nuestra apertura siendo el lugar de encuentro de quienes saben que el día empieza mejor cuando empieza bien.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
