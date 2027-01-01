import { coursePreview } from './scripts/coursePreview.ts'
import { courseDirectory } from './scripts/courseDirectory.ts'
import { discovery } from './scripts/discovery/plugin.ts'
import { glyphs } from './scripts/glyphs.ts'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    coursePreview(),
    courseDirectory(),
    { name: 'foundation-icons', transformIndexHtml: () => [glyphs()] },
    discovery(),
  ],
  // The worker-only import otherwise triggers a dev reload on the very first Run.
  optimizeDeps: {
    include: [
      '@bjorn3/browser_wasi_shim',
      'sql.js',
      'quickjs-emscripten-core',
      '@jitl/quickjs-singlefile-browser-release-sync',
      'parse5',
      'fflate',
    ],
  },
  server: { watch: { ignored: ['**/.tmp/**', '**/test-results/**', '**/*.log'] } },
  build: { target: 'es2022' },
})
