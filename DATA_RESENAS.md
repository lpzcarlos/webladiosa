# Data — Reseñas
## Archivo: /data/resenas.ts

```typescript
export interface Resena {
  id: number;
  nombre: string;
  texto: string;
  estrellas: number;
  fuente: string;
}

export const resenas: Resena[] = [
  {
    id: 1,
    nombre: "María G.",
    texto: "El mejor brunch de Coslada sin duda. Las hogazas están increíbles y el café es de los mejores que he tomado. El local tiene un ambiente muy acogedor, perfecto para tomarse las mañanas con calma.",
    estrellas: 5,
    fuente: "Google"
  },
  {
    id: 2,
    nombre: "Carlos M.",
    texto: "Descubrí Sesimbra hace unos meses y ya es mi sitio de referencia para los fines de semana. El croissant a la plancha con jamón ibérico y aguacate es una auténtica pasada. Muy buen servicio también.",
    estrellas: 5,
    fuente: "Google"
  },
  {
    id: 3,
    nombre: "Laura P.",
    texto: "Un lugar especial. Se nota que cuidan mucho los ingredientes y la presentación. Los bowls de yogurt son deliciosos y el ambiente invita a quedarse. Repetiremos seguro.",
    estrellas: 5,
    fuente: "Google"
  },
  {
    id: 4,
    nombre: "Javier R.",
    texto: "Llevaba tiempo buscando un sitio así cerca de casa. Café de especialidad de verdad, carta variada y con opciones sin gluten. El local es precioso y el equipo encantador.",
    estrellas: 5,
    fuente: "Google"
  }
];
```
