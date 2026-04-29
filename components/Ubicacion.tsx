import { MapPin, Clock } from 'lucide-react';

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="w-full bg-sand py-20 lg:py-28 border-t border-espresso/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* Info Column */}
          <div className="w-full lg:w-[40%] flex flex-col justify-center">
            <h2 className="font-serif text-[32px] md:text-[40px] text-espresso mb-8">
              Cómo llegar
            </h2>

            <div className="space-y-8 font-sans text-espresso/90">
              {/* Address */}
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-taupe shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[16px]">Calle Méjico 16.</p>
                  <p className="text-[15px] mb-2">28823, Coslada, Madrid</p>
                  <p className="text-[14px] text-taupe">
                    Nos encontramos cerca del C.C. La Rambla en Coslada.
                    Fácil acceso en metro (L7, estación La Rambla) y con aparcamiento disponible en los alrededores.
                  </p>
                </div>
              </div>

              {/* Schedule */}
              <div className="flex gap-4">
                <Clock className="w-6 h-6 text-taupe shrink-0 mt-3" />
                <div className="w-full">
                  <table className="w-full text-[15px] text-left">
                    <tbody>
                      <tr className="border-b border-border/40">
                        <td className="py-2 font-medium">Lunes a viernes</td>
                        <td className="py-2 text-right">07:00 – 23:00</td>
                      </tr>
                      <tr className="border-b border-border/40">
                        <td className="py-2 font-medium">Sábados y Domingos</td>
                        <td className="py-2 text-right">06:00 – 24:00</td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="text-[14px] text-taupe mt-4 italic">
                    ¿Tienes alguna duda? Escríbenos por Instagram <a href="https://instagram.com/ladiosachurreria" target="_blank" rel="noopener noreferrer" className="underline hover:text-espresso transition-colors">@ladiosachurreria</a>
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <a
                  href="https://maps.app.goo.gl/w1LpSfMS9KdRXiCZA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-espresso text-sand px-6 py-3 rounded-full font-sans text-[15px] transition-colors duration-200 hover:bg-espresso-hover w-full sm:w-auto"
                >
                  Ver en Google Maps
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="w-full lg:w-[60%] h-[400px] lg:h-auto min-h-[400px] rounded-[12px] overflow-hidden bg-sand border border-border/40 shadow-sm relative group">
            <iframe
              src="https://maps.google.com/maps?q=40.427141,-3.545255&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'contrast(1.1) opacity(0.95)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de ubicación de La Diosa Churrería"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            ></iframe>
            {/* Overlay para evitar scroll accidental del mapa, se oculta al hacer hover si quieres, pero en general ayuda al diseño */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(0,0,0,0.05)] rounded-[12px]"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
