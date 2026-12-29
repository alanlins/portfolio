/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages serves project sites from /<repo-name>/ — update this to
  // match your repository name before deploying (see README.md). Only
  // applied on production builds so local dev keeps serving from "/".
  base: command === 'build' ? '/portfolio/' : '/',
  plugins: [react(), tailwindcss()],
  build: {
    // páginas: o portfólio e os artigos (cada artigo é uma página própria, servida como pasta no GitHub Pages)
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        smartHome: fileURLToPath(new URL('./articles/smart-home/index.html', import.meta.url)),
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
}))
