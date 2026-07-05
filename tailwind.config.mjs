/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0c',
          900: '#0e0e11',
          800: '#141419',
          700: '#1c1c22',
          600: '#26262e',
        },
        bone: {
          50: '#f7f4ee',
          100: '#efece4',
          300: '#c9c5bb',
          500: '#9a968c',
        },
        accent: {
          DEFAULT: '#d6a45c',
          soft: '#e6c48f',
          deep: '#b07f38',
        },
        ember: '#c8643a',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      maxWidth: {
        content: '72rem',
      },
      keyframes: {
        'gradient-drift': {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(3%,-4%,0) scale(1.08)' },
        },
        'gradient-drift-2': {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1.05)' },
          '50%': { transform: 'translate3d(-4%,3%,0) scale(1)' },
        },
      },
      animation: {
        'gradient-drift': 'gradient-drift 18s ease-in-out infinite',
        'gradient-drift-2': 'gradient-drift-2 22s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
