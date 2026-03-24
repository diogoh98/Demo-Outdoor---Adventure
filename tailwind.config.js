/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'earth': '#1C1A17',
        'earth-mid': '#252219',
        'earth-soft': '#2E2B22',
        'amber': '#E8861A',
        'amber-light': '#F4A94A',
        'amber-pale': '#3D2E0F',
        'white': '#FFFFFF',
        'white-muted': '#B0A99A',
        'white-faint': '#3A3630',
        'forest': '#2D4A2D',
        'sky': '#2A4A6B',
      },
      fontFamily: {
        'display': ['"Barlow Condensed"', 'sans-serif'],
        'sans': ['Barlow', 'sans-serif'],
        'mono': ['"Space Mono"', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '4px',
      }
    },
  },
  plugins: [],
}
