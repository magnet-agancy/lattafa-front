// prettier.config.mjs
/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
const config = {
  semi: true,
  singleQuote: true,
  trailingComma: 'all',
  tailwindStylesheet: './app/globals.css',
  tailwindFunctions: ['cn', 'clsx', 'cva'],
  plugins: ['prettier-plugin-tailwindcss'],
};

export default config;