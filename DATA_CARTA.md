# Data — Carta completa
## Archivos en /data/

---

## carta-tostadas.ts

```typescript
export interface ItemCarta {
  nombre: string;
  descripcion?: string;
  precio: number;
}

export interface SubcategoriaCarta {
  titulo: string;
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
```

---

## carta-bagel-brioche.ts

```typescript
export const bagelBrioche: SubcategoriaCarta[] = [
  {
    titulo: "Bagel",
    items: [
      { nombre: "Queso crema, aguacate, bacon y huevo", precio: 5.50 },
      { nombre: "Tomate, jamón ibérico y rúcula", precio: 5.50 },
      { nombre: "Queso crema, salmón y rúcula", precio: 5.50 }
    ]
  },
  {
    titulo: "Brioche",
    items: [
      { nombre: "Huevo revuelto, aguacate y bacon", precio: 5.50 },
      { nombre: "Huevo revuelto, jamón york y queso", precio: 5.50 }
    ]
  },
  {
    titulo: "Mini tortilla de patata con cebolla",
    items: [
      { nombre: "Mini tortilla de patata con cebolla", precio: 4.50 }
    ]
  }
];
```

---

## carta-croissant-bowl.ts

```typescript
export const croissantBowl: SubcategoriaCarta[] = [
  {
    titulo: "Croissant a la plancha",
    items: [
      { nombre: "Mixto", precio: 3.80 },
      { nombre: "Mantequilla y mermelada", precio: 2.00 }
    ]
  },
  {
    titulo: "Croissant Brioche",
    items: [
      { nombre: "Simple", precio: 2.00 },
      { nombre: "Nocilla", precio: 2.90 },
      { nombre: "Nocilla y banana", precio: 3.50 },
      { nombre: "Crema pastelera", precio: 2.90 },
      { nombre: "Crema pastelera y fresas", precio: 3.60 },
      { nombre: "Crema de lotus", precio: 3.60 },
      { nombre: "Dulce de leche, fresas y banana", precio: 3.90 },
      { nombre: "Jamón York y queso", precio: 3.50 },
      { nombre: "Mozzarella, cherries, rúcula y pesto", precio: 3.90 },
      { nombre: "Jamón ibérico y aguacate", precio: 4.30 }
    ]
  },
  {
    titulo: "Bowl de yogurt",
    items: [
      {
        nombre: "Frutos rojos",
        descripcion: "Con granola casera y miel",
        precio: 4.80
      },
      {
        nombre: "Banana y fresas",
        descripcion: "Con granola casera y miel",
        precio: 4.80
      }
    ]
  }
];
```

---

## carta-bebidas.ts

```typescript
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
```
