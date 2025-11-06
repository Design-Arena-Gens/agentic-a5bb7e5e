import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        dusk: '#1d1b2f',
        dawn: '#f6e7c1',
        peacock: '#1f6f8b',
        gold: '#f7b733'
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      animation: {
        'slow-spin': 'spin 22s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
