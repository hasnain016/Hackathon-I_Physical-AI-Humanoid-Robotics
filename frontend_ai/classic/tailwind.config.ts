import type {Config} from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,jsx,ts,tsx,md,mdx}',
    './docs/**/*.{js,jsx,ts,tsx,md,mdx}',
    './blog/**/*.{js,jsx,ts,tsx,md,mdx}',
    './node_modules/@docusaurus/core/lib/**/*.js',
    './node_modules/@docusaurus/theme-classic/lib/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#EC4186',
        secondary: '#38124A',
        accent: '#EE544A',
        background: '#FFFFFF',
      },
    },
  },
  plugins: [],
};
export default config;