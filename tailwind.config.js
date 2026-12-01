import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#142D4E', 800: '#0F233D', 900: '#0B1A2E' },
        brand: { DEFAULT: '#2563EB', dark: '#1D4ED8', light: '#60A5FA' },
        success: { DEFAULT: '#16A36A' },
        ink: '#172033',
        mist: '#F8FAFC',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(20,45,78,.08), 0 8px 24px rgba(20,45,78,.06)',
        lift: '0 12px 32px rgba(20,45,78,.14)',
      },
    },
  },
  plugins: [],
} satisfies Config
