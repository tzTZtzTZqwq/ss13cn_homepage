import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import {resolve} from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'src/pages/main/index.html'),
        tutorial: resolve(__dirname, 'src/pages/tutorial/tutorial.html')
      }
    },
  },
  server: {
    host: '0.0.0.0',
    hmr: {
      clientPort: 443
    }
  },
  resolve: {
    alias: {
      '@': '/src',
      '@assets': '/src/assets'
    }
  },
})
