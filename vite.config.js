import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/aquarium/', // GitHub Pages 的倉庫路徑
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})
