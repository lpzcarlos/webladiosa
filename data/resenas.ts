export interface Resena {
  id: number;
  nombre: string;
  texto: string;
  estrellas: number;
}

export const resenas: Resena[] = [
  {
    id: 1,
    nombre: "Diego P.",
    texto: "Experiencia super buena, el sitio está súper bien ambientado, aunque había mucha gente. El servicio fue bueno, muy majos y no fueron lentos. Los creps están muy buenos y están bien de tamaño igual que los gofres, el batido de pistacho está buenísimo y lo mejor es el final, calidad/cantidad/precio está muy bien. Estoy seguro de que volvere.",
    estrellas: 5
  },
  {
    id: 2,
    nombre: "Sabrina S.",
    texto: "Lugar espectacular para ir a comer unos churros y porras y tomar algo. Pedimos churros, porras, pan con tomate y jamón y todo espectacular, super rico. El chocolate es riquísimo. La atención del personal es genial, nos atendieron de 10, super amables.",
    estrellas: 5
  },
  {
    id: 3,
    nombre: "Elena G.",
    texto: "Hemos ido a celebrar la jubilacion de mi madre y hemos quedado muy satisfechos!! Muy amables, buen servicio y la merienda de churros y porras buenisimo!! Ademas han tenido un pedazo de detalle sorprendiendonos con unas tortitas con una vela! 100% recomendable!.",
    estrellas: 5
  },
  {
    id: 4,
    nombre: "Ion A.",
    texto: "Un sitio muy chulo para merendar,cenar,desayunar... Nos atendieron muy bien y la jefa es muy agradable. Sitio que volveré seguro. Tienen de todo, tienen tanto que cuesta hasta elegir. Unos precios bien.",
    estrellas: 5
  }
];
