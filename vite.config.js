import { defineConfig } from 'vite'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// Change this when releasing a new version
const VERSION = '1.0.0'

export default defineConfig({
  build: {
    outDir: `dist/v${VERSION}`,
    emptyOutDir: true,
    cssCodeSplit: false,
    sourcemap: true,
    minify: 'esbuild',
    rollupOptions: {
      input: resolve(__dirname, 'src/js/main.js'),
      output: {
        // Bundle all JS into a single IIFE-style entry file
        entryFileNames: 'app.bundle.min.js',
        chunkFileNames: 'app.bundle.min.js',
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name || ''
          if (name.endsWith('.css') || name === 'main.css') {
            return 'app.min.css'
          }
          return '[name][extname]'
        },
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Silence Bootstrap's own @import deprecation warnings
        silenceDeprecations: ['import', 'mixed-decls', 'color-functions', 'global-builtin', 'legacy-js-api'],
        quietDeps: true,
      },
    },
    devSourcemap: true,
  },
})
