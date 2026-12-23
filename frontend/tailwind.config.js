export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        paper: '#FFFFFF',
        grey70: '#555555',
        grey30: '#BDBDBD',
        grey05: '#F2F2F2',
        mute: '#555555',
        stone: '#F2F2F2',
        line: '#E2E2E2',
        lamp: '#C9A464',
        deep: '#9A7A3F',
      },
      fontFamily: {
        display: ['Figtree', 'Cairo', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'Cairo', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
