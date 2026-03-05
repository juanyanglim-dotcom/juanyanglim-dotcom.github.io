import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => {
  const branch = process.env.BRANCH_NAME || 'main'
  return {
    base: `/${branch}/`,
    build: {
      outDir: 'dist',
    },
  }
})
