import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // optimizeDeps: {
  //   include: ['@revolist/react-datagrid', 'revolist/revogrid-pro'],
  // },
  server: {
    host: true,
    port: 3000
  },
  ssr: false,
  build: {
    ssr: false
  }
})
