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
                  <p className="font-medium text-[16px]">C. del Mar Cantábrico, 3, posterior; Entrada por Plaza Mar Caribe.</p>
                  <p className="text-[15px] mb-2">28821, Coslada, Madrid</p>
                  <p className="text-[14px] text-taupe">
                    Nos encontramos en la Plaza Mar Caribe, en el Barrio Del Puerto.
                    Fácil acceso en metro (L7, estación Barrio Del Puerto) y con aparcamiento disponible en los alrededores.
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
                        <td className="py-2 text-right">09:00 – 13:00<br />17:00 – 20:30</td>
                      </tr>
                      <tr className="border-b border-border/40">
                        <td className="py-2 font-medium">Sábados</td>
                        <td className="py-2 text-right">09:00 – 13:00</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-medium">Domingos</td>
                        <td className="py-2 text-right">09:00 – 13:00<br />17:00 – 20:00</td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="text-[14px] text-taupe mt-4 italic">
                    ¿Tienes alguna duda? Escríbenos por Instagram <a href="https://instagram.com/sesimbra_coffee" target="_blank" rel="noopener noreferrer" className="underline hover:text-espresso transition-colors">@sesimbra_coffee</a>
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <a
                  href="https://www.google.com/maps/place/Sesimbra+%26+coffee/@40.4201559,-3.5711779,663m/data=!3m2!1e3!4b1!4m6!3m5!1s0xd4231006a2cb067:0x84931b5a0010894e!8m2!3d40.4201559!4d-3.568603!16s%2Fg%2F11ldkdmp5p?entry=ttu"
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
          <div className="w-full lg:w-[60%] h-[400px] lg:h-auto min-h-[400px] rounded-[12px] overflow-hidden bg-sand">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.45828452187!2d-3.5711779240414734!3d40.42015587144212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4231006a2cb067%3A0x84931b5a0010894e!2sSesimbra%20%26%20coffee!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de ubicación de Sesimbra & Coffee"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
