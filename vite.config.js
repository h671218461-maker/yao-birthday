import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/yao-birthday/' // 设置为新仓库名，确保在 GitHub Pages 上正确加载资源
})