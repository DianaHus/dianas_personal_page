/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Colori del sito: burro e blu si ribaltano tra chiaro e scuro, sole è l'accento
        // (sopra il sole il testo è sempre blu)
        pop: {
          burro: '#FFF3C4',
          blu: '#1B2FBF',
          sole: '#FFD84A',
        },
      },
      fontFamily: {
        // Testi
        sans: ['Inter', 'system-ui', 'sans-serif'],
        // Titoli
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
