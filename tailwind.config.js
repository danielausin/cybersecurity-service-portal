/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}', './{components,pages,data}/**/*.{ts,tsx}'],
  theme: { extend: { colors: {
    'brand-bg': '#0D1117',
    'brand-surface': '#161B22',
    'brand-border': '#30363D',
    'brand-primary': '#58A6FF',
    'brand-secondary': '#C9D1D9',
    'brand-muted': '#8B949E',
    'brand-success': '#3FB950',
    'brand-warning': '#D29922',
    'brand-danger': '#F85149',
  } } },
};
