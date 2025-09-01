export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        'navy': {
          50: '#f0f2f5',
          100: '#d9dfe8',
          200: '#b3c0d2',
          300: '#8da1bc',
          400: '#6682a6',
          500: '#4f6990',
          600: '#3f5476',
          700: '#304060',
          800: '#1e2c4a',
          900: '#0d1830',
        },
        'sand': {
          50: '#fbf9f2',
          100: '#f7f2e4',
          200: '#efe5c9',
          300: '#e7d8ae',
          400: '#dfcb93',
          500: '#d7be78',
          600: '#c9aa5c',
          700: '#b5944a',
          800: '#97783d',
          900: '#796230',
        }
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Montserrat', 'system-ui', 'sans-serif'],
      }
    }
  }
}