import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de cookies — Sesimbra & Coffee',
  robots: 'noindex, nofollow'
}

export default function CookiesPage() {
  return (
    <div className="w-full bg-sand min-h-screen pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 format max-w-none text-espresso">
        <h1 className="font-serif text-[40px] mb-8">Política de cookies</h1>
        
        <div className="font-sans text-[16px] leading-[1.7] space-y-6 text-espresso/90">
          <div>
            <h2 className="font-bold mb-2">1. ¿Qué son las cookies?</h2>
            <p>Las cookies son pequeños archivos de texto que los sitios web almacenan en tu dispositivo para mejorar la experiencia de navegación.</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">2. Cookies que utilizamos</h2>
            <p className="mb-4">Este sitio web utiliza únicamente cookies técnicas necesarias para el funcionamiento de la página. No utilizamos cookies de seguimiento ni publicitarias.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-espresso/20">
                    <th className="py-2 pr-4 font-bold">Tipo</th>
                    <th className="py-2 pr-4 font-bold">Nombre</th>
                    <th className="py-2 pr-4 font-bold">Finalidad</th>
                    <th className="py-2 font-bold">Duración</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/80">
                    <td className="py-2 pr-4">Técnica</td>
                    <td className="py-2 pr-4">sesion</td>
                    <td className="py-2 pr-4">Funcionamiento básico de la web</td>
                    <td className="py-2">Sesión</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="font-bold mb-2">3. Cómo gestionar las cookies</h2>
            <p>Puedes configurar tu navegador para bloquear o eliminar cookies. Ten en cuenta que esto puede afectar a algunas funcionalidades del sitio.</p>
          </div>

          <div>
            <h2 className="font-bold mb-2">4. Más información</h2>
            <p>Para más información sobre el tratamiento de tus datos, consulta nuestra <a href="/privacidad" className="underline hover:text-taupe transition-colors">Política de privacidad</a>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
