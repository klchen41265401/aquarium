import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: './', // 使用相对路径，适用于 GitHub Pages
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})
