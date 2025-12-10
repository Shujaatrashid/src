/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand Color (Deep Pine)
        primary: '#194141',
        
        // Luxury/Action Color (Gold)
        secondary: '#D4AF37',
        
       // Backgrounds (Off-white)
        background: '#fff8ec',  // Changed from #F9F9F7
        
        // Surface color (Cards, Inputs)
        surface: '#FFFFFF',
        
        // Text Colors
        'text-primary': '#1A202C',
        'text-secondary': '#718096',
        
        // Semantic Colors
        success: '#38A169',
        error: '#E53E3E',
        
        // Overlay for menus
        overlay: 'rgba(25, 65, 65, 0.95)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-luxury': 'linear-gradient(135deg, #194141 0%, #2D5A5A 100%)',
      },
    },
  },
  plugins: [],
}