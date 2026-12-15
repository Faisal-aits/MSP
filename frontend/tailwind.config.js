export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#111310',
        panel: '#1a1d18',
        panel2: '#22261f',
        ink: '#f2f0e9',
        paper: '#f2f0e9',
        mute: '#a5a99e',
        muted: '#a5a99e',
        line: '#373c33',
        gold: '#c6a77a',
        accent: '#c6a77a',
        ivory: '#e8e7df',
        obsidian: '#0b0d0a',
        stone: '#22261f',
        surface: '#1a1d18',
        dark: '#0b0d0a',
      },
      fontFamily: {
        display: ['Manrope', 'Alexandria', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'Alexandria', 'system-ui', 'sans-serif'],
        arabic: ['Alexandria', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
