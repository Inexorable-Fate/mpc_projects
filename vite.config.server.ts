import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    ssr: 'src/server/main.ts',
    outDir: './dist/server',
    target: 'esnext',
    copyPublicDir: false,
  },
})
