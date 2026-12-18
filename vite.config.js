import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-m1s1/
export default defineConfig({
  base: '/joye-m1s1/',
  server: {
    port: 5185,
    open: false
  },
  preview: {
    port: 4185
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
