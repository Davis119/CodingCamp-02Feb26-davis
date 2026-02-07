import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path' // WAJIB ADA

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        pageI: resolve(__dirname, 'Urgen & Penting.html'),
        pageII: resolve(__dirname, 'Tidak Urgen & Penting.html'),
        pageIII: resolve(__dirname, 'Urgen & Tidak Penting.html'),
        pageIV: resolve(__dirname, 'Tidak Urgen & Tidak Penting.html'),
        page_Input: resolve(__dirname, 'Detail_Tugas.html'),
      },
    },
  },
})
