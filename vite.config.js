import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // Use dynamic base for GitHub Pages project sites
  // If REPO_NAME is provided (e.g., via GitHub Actions), set base to "/<repo>/"
  base: process.env.REPO_NAME ? `/${process.env.REPO_NAME}/` : '/',
})
