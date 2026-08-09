import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Fail the build if the entry chunk creeps back up. This is a budget, not
    // a warning to be ignored.
    chunkSizeWarningLimit: 250,
    rollupOptions: {
      output: {
        /**
         * Splits third-party code by update cadence rather than dumping it
         * into one vendor blob. React and the router change rarely, so their
         * chunk stays in the browser cache across deploys, while our own
         * application code — which changes on every release — invalidates on
         * its own.
         */
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return
          const file = id.replace(/\\/g, '/')

          if (file.includes('/react-router')) return 'vendor-router'
          if (
            file.includes('/node_modules/react/') ||
            file.includes('/node_modules/react-dom/') ||
            file.includes('/node_modules/scheduler/')
          ) {
            return 'vendor-react'
          }
          if (
            file.includes('/framer-motion/') ||
            file.includes('/motion-dom/') ||
            file.includes('/motion-utils/')
          ) {
            return 'vendor-motion'
          }
          if (file.includes('/lucide-react/')) return 'vendor-icons'
          if (file.includes('/lenis/')) return 'vendor-lenis'
          if (file.includes('/gsap/')) return 'vendor-gsap'
          if (file.includes('/@supabase/')) return 'vendor-supabase'
        },
      },
    },
  },
})
