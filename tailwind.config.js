/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Source Serif 4', 'Lora', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
        lora: ['Lora', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
        merriweather: ['Merriweather', 'serif'],
        roboto: ['Roboto', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      colors: {
        accent: 'rgb(var(--accent) / <alpha-placeholder>)',
        'accent-2': 'rgb(var(--accent-2) / <alpha-placeholder>)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'glow': '0 0 40px -10px rgb(var(--accent) / 0.5)',
        'soft': '0 4px 24px -8px rgba(0,0,0,0.12)',
        'card': '0 8px 32px -12px rgba(0,0,0,0.18)',
        'premium': '0 20px 60px -20px rgba(0,0,0,0.25)',
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
      },
      keyframes: {
        'fade-in': { from: { opacity: 0 }, to: { opacity: 1 } },
        'slide-up': { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};
