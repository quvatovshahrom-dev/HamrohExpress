/** @type {import('tailwindcss').Config} */
module.exports = {
  // NativeWind v4 сканeroonho дар app ga мегузарad
  content: [
    './App.tsx',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Hamroh Express Navy design system (аз styles.css истихроҷ шуд)
        background: '#09203E',
        foreground: '#F6F7F8',
        card: '#0D2B53',
        'card-foreground': '#F6F7F8',
        popover: '#0D2B53',
        'popover-foreground': '#F6F7F8',
        primary: {
          DEFAULT: '#2375C3',
          foreground: '#F6F7F8',
          glow: '#2E80C2',
        },
        secondary: {
          DEFAULT: '#19467B',
          foreground: '#E6EEF5',
        },
        muted: {
          DEFAULT: '#19467B',
          foreground: '#B6C6DB',
        },
        accent: {
          DEFAULT: '#1C5592',
          foreground: '#F6F7F8',
        },
        destructive: {
          DEFAULT: '#DC2626',
          foreground: '#F6F7F8',
        },
        border: '#3A5A82',
        input: '#2A4A72',
        ring: '#2E80C2',
      },
      borderRadius: {
        sm: 6,
        md: 8,
        lg: 10,
        xl: 14,
        '2xl': 18,
        '3xl': 22,
        '4xl': 26,
      },
      fontFamily: {
        sans: ['System'],
      },
    },
  },
  plugins: [],
};
