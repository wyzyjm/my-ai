import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    server: {
      host: "0.0.0.0",
      port: 5173,
      proxy: {
        '/langwell-api': {
          target: env.VITE_BASE_API?.trim(),
          changeOrigin: true,
        },
        '/api': {
          target: env.VITE_USERINFO_BASS?.trim(),
          changeOrigin: true,
        },
      },
    }
  }
})