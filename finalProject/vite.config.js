import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vite.dev/config/
export default defineConfig(() => {
  // offline build = one html file you can just open
  const offline = process.env.VITE_OFFLINE === '1'
  return {
    base: offline ? './' : '/',
    plugins: [react(), ...(offline ? [viteSingleFile()] : [])],
  }
})
