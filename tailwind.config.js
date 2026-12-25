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
        // Colori della home: burro e blu si ribaltano tra chiaro e scuro, sole è l'accento
        pop: {
          burro: '#FFF3C4',
          blu: '#1B2FBF',
          sole: '#FFD84A',
        },
      },
      fontFamily: {
        // Serif per i titoli — elegante e con carattere
        serif: ['Playfair Display', 'Georgia', 'serif'],
        // Sans-serif per il corpo — leggibile e moderna
        sans: ['Inter', 'system-ui', 'sans-serif'],
        // Titoli della home
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
