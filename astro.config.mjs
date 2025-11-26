// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import vue from '@astrojs/vue';

/**
 * Astro Configuration
 * 
 * This file configures how Astro builds your site.
 * 
 * Key concepts:
 * - integrations: Add frameworks like React, Vue, etc.
 * - output: 'static' means pre-render everything at build time (fastest!)
 * - vite: Configure the underlying build tool
 */
export default defineConfig({
  // Add React support for interactive components (islands)
  // Add Tailwind for styling
  integrations: [
    react(),
    vue(), 
    tailwind({
      // Don't apply base styles - we'll use custom ones
      applyBaseStyles: false,
    })
  ],

  // Generate static HTML files (not server-rendered)
  // This makes your site blazingly fast!
  output: 'static',

  // Vite configuration for build optimizations
  vite: {
    build: {
      // Split CSS for better caching
      cssCodeSplit: true,
      // Optimize chunk sizes
      rollupOptions: {
        output: {
          manualChunks: {
            // Group React libraries together
            'react-vendor': ['react', 'react-dom'],
          },
        },
      },
    },
  },
});
