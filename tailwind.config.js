/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        trendy: {
          orange: '#FF6B35',
          orangeDark: '#E85A1F',
          peach: '#FFE8DC',
          pink: '#FFB6C9',
          blush: '#FFF0F3',
          lilac: '#C9A7EB',
          lavender: '#F3E8FF',
          gold: '#D4AF37',
          ink: '#1A1A1A',
          smoke: '#6B7280',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(255, 107, 53, 0.25)',
        card: '0 8px 30px -6px rgba(0, 0, 0, 0.12)',
        glow: '0 0 0 4px rgba(255, 107, 53, 0.15)',
      },
    },
  },
  plugins: [],
}
