/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        // Use CSS RGB variables so runtime theme switches update Tailwind utilities
        'polux-bg': 'rgb(var(--polux-bg-rgb) / <alpha-value>)',
        'polux-card': 'rgb(var(--polux-card-rgb) / <alpha-value>)',
        'polux-accent': 'rgb(var(--polux-accent-rgb) / <alpha-value>)',
      }
    },
  },
  plugins: [],
}
