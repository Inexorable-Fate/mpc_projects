import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'
import { projectsBuilder } from './vite-plugin-project-builder/index.ts'

export default defineConfig({
  build: {
    outDir: './dist/client',
    target: 'esnext',
  },
  plugins: [
    react(),
    projectsBuilder({
      projectsDir: path.join('projects'),
      projectsFilename: 'projects.json',
    }),
  ],
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: [
          'import',
          'if-function',
          'global-builtin',
          'color-functions',
        ],
      },
    },
  },
})
