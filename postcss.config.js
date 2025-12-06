module.exports = {
  plugins: {
    'postcss-import': {},
    'tailwindcss/nesting': {},
    'tailwindcss': {},
    'postcss-nested': {},
    'postcss-preset-env': {
      features: { 'nesting-rules': false },
    },
    'autoprefixer': {},
  },
}
