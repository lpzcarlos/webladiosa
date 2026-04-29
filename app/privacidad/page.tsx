import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de privacidad — Sesimbra & Coffee',
  robots: 'noindex, nofollow'
}

export default function PrivacidadPage() {
  return (
    <div className="w-full bg-sand min-h-screen pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 format max-w-none text-espresso">
        <h1 className="font-serif text-[40px] mb-8">Política de privacidad</h1>
        
        <div className="font-sans text-[16px] leading-[1.7] space-y-6 text-espresso/90">
          <div>
            <h2 className="font-bold mb-2">1. Responsable del tratamiento</h2>
            <p>Sesimbra & Coffee · Plaza Mar Caribe, s/n · 28820 Coslada, Madrid · info@sesimbracoffee.es</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">2. Datos que recabamos</h2>
            <p>Esta página web no recaba datos personales de forma activa. En caso de contacto a través de correo electrónico o redes sociales, los datos facilitados serán utilizados exclusivamente para responder a tu solicitud.</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">3. Finalidad y base legal</h2>
            <p>Los datos se tratan con la finalidad de gestionar las comunicaciones recibidas. La base legal es el consentimiento del interesado (art. 6.1.a RGPD).</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">4. Conservación de datos</h2>
            <p>Los datos se conservarán durante el tiempo necesario para atender tu solicitud y, en su caso, para cumplir con obligaciones legales.</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">5. Derechos del usuario</h2>
            <p>Tienes derecho a acceder, rectificar, suprimir, oponerte y limitar el tratamiento de tus datos. Puedes ejercerlos escribiendo a info@sesimbracoffee.es.</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">6. Modificaciones</h2>
            <p>Sesimbra & Coffee se reserva el derecho a modificar esta política. Se recomienda revisarla periódicamente.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
