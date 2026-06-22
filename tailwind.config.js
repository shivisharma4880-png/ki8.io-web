/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#050505',
        'bg-card': '#0F0F10',
        'primary': '#CCFF00',
        'primary-dim': '#99CC00',
        'text-main': '#FFFFFF',
        'text-muted': '#888888',
        'border': '#222222',
      },
      fontFamily: {
        'heading': ['Space Grotesk', 'sans-serif'],
        'body': ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(204, 255, 0, 0.15)',
      },
    },
  },
  plugins: [],
}
