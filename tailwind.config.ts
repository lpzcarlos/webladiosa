import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        // Nuevos colores solicitados
        'chocolate': '#3B2A1E',
        'dorado': '#D4A24C',
        'blanco': '#FFFFFF',
        'beige': '#F5E6D3',
        'negro': '#111111',
        
        // Mapeo de colores antiguos para no romper la web actual
        'sand': '#F5E6D3', // Beige cálido
        'sand-light': '#FFFFFF', // Blanco
        'espresso': '#111111', // Negro para textos
        'espresso-hover': '#3B2A1E', // Chocolate
        'taupe': '#D4A24C', // Dorado
        'border': '#D6CFC3', // Restaurar color de borde original para mantener la estética limpia
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        serif: ['var(--font-playfair)'],
      },
    },
  },
  plugins: [],
};
export default config;
