/** @type {import('tailwindcss').Config} */

/**
 * Tailwind CSS Configuration
 * 
 * This configures which files Tailwind should scan for class names.
 * It also lets you customize colors, spacing, etc.
 */
export default {
  // Tell Tailwind where to look for class names
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'
  ],
  
  theme: {
    extend: {
      // Custom colors from your design
      colors: {
        'slate': {
          50: '#f8fafc',
          700: '#334155',
        },
        'purple': {
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
        'indigo': {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          700: '#4338ca',
          800: '#3730a3',
        },
        'cyan': {
          800: '#0c4a6e',
        },
        'violet': {
          700: '#6d28d9',
          900: '#4c1d95',
        },
        'sky': {
          50: '#f0f9ff',
          200: '#bae6fd',
          800: '#075985',
        },
      },
      
      // Custom font family
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  
  plugins: [],
}
