import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aviso legal — Sesimbra & Coffee',
  robots: 'noindex, nofollow'
}

export default function AvisoLegalPage() {
  return (
    <div className="w-full bg-sand min-h-screen pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 format max-w-none text-espresso">
        <h1 className="font-serif text-[40px] mb-8">Aviso legal</h1>
        
        <div className="font-sans text-[16px] leading-[1.7] space-y-6 text-espresso/90">
          <div>
            <h2 className="font-bold mb-2">1. Titular del sitio web</h2>
            <p>Sesimbra & Coffee · Plaza Mar Caribe, s/n · 28820 Coslada, Madrid</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">2. Objeto</h2>
            <p>El presente aviso legal regula el acceso y uso del sitio web sesimbracoffee.es. El acceso implica la aceptación de estas condiciones.</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">3. Propiedad intelectual</h2>
            <p>Todos los contenidos del sitio web (textos, imágenes, diseño y código) son propiedad de Sesimbra & Coffee o cuentan con la correspondiente autorización de uso. Queda prohibida su reproducción sin autorización expresa.</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">4. Responsabilidad</h2>
            <p>Sesimbra & Coffee no se responsabiliza de los daños derivados del uso del sitio web ni de posibles errores en los contenidos.</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">5. Legislación aplicable</h2>
            <p>Este aviso legal se rige por la legislación española. Para cualquier controversia serán competentes los juzgados de Madrid.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
