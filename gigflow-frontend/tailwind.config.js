/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#4f46e5',
          600: '#4f46e5',
          700: '#4338ca'
        },
        accent: '#06b6d4',
        muted: '#64748b',
        surface: '#ffffff',
        bg: '#f8fafc',
        danger: '#ef4444',
        success: '#10b981'
      },
      boxShadow: {
        subtle: '0 6px 18px rgba(15, 23, 42, 0.06)'
      }
    },
  },
  plugins: [],
};
