import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'


export default defineConfig({
  plugins: [vue()],
  base: '/hello-vue3/',
  build: { outDir: 'docs' }
})
