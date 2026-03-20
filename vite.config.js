import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Set base to './' so asset paths work on GitHub Pages subdirectory hosting.
  // Change to '/' if you're using a custom domain or deploying to the root.
  base: './',
})
