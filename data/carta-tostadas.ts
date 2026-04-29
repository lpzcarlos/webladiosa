export interface ItemCarta {
  nombre: string;
  descripcion?: string;
  precio: number;
}

export interface SubcategoriaCarta {
  titulo: string;
  subtitulo?: string;
  items: ItemCarta[];
  nota?: string;
}

export const tostadas: SubcategoriaCarta[] = [
  {
    titulo: "Barritas",
    items: [
      {
        nombre: "Barrita entera",
        descripcion: "Con tomate y aceite / mantequilla y mermelada con café o té",
        precio: 3.50
      },
      {
        nombre: "Media barrita",
        descripcion: "Con tomate y aceite / mantequilla y mermelada con café o té",
        precio: 2.50
      },
      {
        nombre: "Barrita entera con jamón ibérico",
        descripcion: "Con tomate y aceite con café o té",
        precio: 5.90
      }
    ],
    nota: "Añade tu café por 1,00€ más"
  },
  {
    titulo: "Hogazas",
    subtitulo: "Hogaza de maíz · Hogaza de Masa Madre · Hogaza de Masa Madre con semillas",
    items: [
      { nombre: "Tomate y aceite", precio: 3.50 },
      { nombre: "Tomate, aceite y jamón ibérico", precio: 5.50 },
      { nombre: "Aguacate y huevo", precio: 4.90 },
      { nombre: "Queso crema, huevo y bacon", precio: 4.90 },
      { nombre: "Mantequilla de cacahuete, fresas, banana y miel", precio: 4.90 },
      { nombre: "Dulce de leche, fresas y banana", precio: 4.90 },
      { nombre: "Queso crema y salmón", precio: 5.50 }
    ],
    nota: "Toppings extra: Aguacate +1,50€ · Huevo / Bacon +1,00€ ud."
  }
];
