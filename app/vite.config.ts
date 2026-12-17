/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * `base` sai de uma variável de ambiente porque o endereço muda conforme
 * onde o sistema é publicado. No GitHub Pages de um repositório o site fica
 * em /<repositorio>/, e sem isso os arquivos de /arte não são encontrados.
 */
export default defineConfig({
  base: process.env.BASE_URL ?? '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/testes/preparo.ts'],
    include: ['src/**/*.teste.{ts,tsx}'],
  },
})
