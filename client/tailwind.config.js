/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { ink: '#09090b', panel: '#111115', accent: '#a3e635' }, boxShadow: { glow: '0 0 35px rgba(163,230,53,.12)' } } },
  plugins: []
};
