/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0066CC',   // Government blue
        secondary: '#2C3E50', // Dark gray for navigation
        accent: '#C53030',    // Seal red for important status
        success: '#16A085',   // Success green
        background: '#F5F7FA', // Main background
        card: '#FFFFFF',     // Card background
        border: '#BDC3C7',    // Neutral gray border
        textSecondary: '#7F8C8D' // Secondary text
      }
    },
  },
  plugins: [],
}