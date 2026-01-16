import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import replaceScriptPlugin from './vite-plugins/replace-script-plugin'

// https://vite.dev/config/
export default defineConfig({
  plugins: [replaceScriptPlugin(), react()],
})
