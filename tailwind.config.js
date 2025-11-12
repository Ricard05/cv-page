/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'typewriter': ['"Special Elite"', 'monospace'],
        'serif': ['"Times New Roman"', 'serif'],
        'mono': ['"Roboto Mono"', 'monospace'],
      },
      colors: {
        'old-paper': '#fcf8e3',
      },
      backgroundImage: {
        'old-paper': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%23e5dcc3\" fill-opacity=\"0.5\"%3E%3Cpath d=\"M11 0L0 11V0h11zM11 60L0 49V60h11zM49 60L60 49V60h-11zM60 11L49 0V11h11z\"/%3E%3C/g%3E%3C/svg%3E')",
      },
    },
  },
  plugins: [],
}
