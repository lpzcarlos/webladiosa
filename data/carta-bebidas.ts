import { SubcategoriaCarta } from "./carta-tostadas";

export const bebidas: SubcategoriaCarta[] = [
  {
    titulo: "Cafés y calientes",
    items: [
      { nombre: "Café natural", precio: 1.60 },
      { nombre: "Capuccino", precio: 3.00 },
      { nombre: "Bombón", precio: 2.50 },
      { nombre: "Colacao", precio: 2.00 },
      { nombre: "Té", precio: 1.80 }
    ]
  },
  {
    titulo: "Frías y zumos",
    items: [
      { nombre: "Zumo de naranja natural", precio: 2.50 },
      { nombre: "Smoothies", precio: 4.50 },
      { nombre: "Zumos: piña, naranja o melocotón", precio: 2.50 }
    ]
  },
  {
    titulo: "Cervezas y refrescos",
    items: [
      { nombre: "Caña Estrella Galicia", precio: 2.00 },
      { nombre: "Doble Estrella Galicia", precio: 2.80 },
      { nombre: "Tercio Estrella Galicia", precio: 2.80 },
      { nombre: "Tercio 0,0% tostada Estrella Galicia", precio: 2.80 },
      { nombre: "Tercio 1906", precio: 3.50 },
      { nombre: "Jarra Estrella Galicia", precio: 3.50 },
      { nombre: "Refrescos", precio: 3.00 },
      { nombre: "Copa de vino", precio: 3.00 },
      { nombre: "Tinto de verano", precio: 3.50 }
    ]
  }
];
