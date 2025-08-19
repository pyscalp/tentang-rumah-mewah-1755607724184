/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#A08A68', // Luxurious gold/bronze
        secondary: '#1A202C', // Deep charcoal/dark blue
        accent: '#F9FAFB', // Off-white/light grey
        text: '#333333', // Dark text
        'text-light': '#666666', // Lighter text
        background: '#FFFFFF', // Pure white background
        'background-dark': '#1A202C', // Dark background for footer/hero overlay
      },
      fontFamily: {
        sans: ['"Playfair Display"', 'serif'], // Elegant serif font for headlines
        body: ['"Open Sans"', 'sans-serif'], // Clean sans-serif for body text
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.3)), url("/images/hero-bg.svg")',
      },
    },
  },
  plugins: [],
}