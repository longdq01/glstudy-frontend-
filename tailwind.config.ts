import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#155dfc', dark: '#1447e6' },
        'btn-dark': '#030213',
        'text-heading': '#101828',
        'text-body': '#4a5565',
        'text-muted': '#717182',
        'input-bg': '#f3f3f5',
        'tab-bg': '#ececf0',
        'bg-main': '#f9fafb',
        border: 'rgba(0,0,0,0.1)',
      },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      borderRadius: { card: '14px' },
    },
  },
  plugins: [],
}
export default config
