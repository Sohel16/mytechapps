import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()], // Enables React support in Vite, transforming JSX and other React-specific syntax into standard JavaScript that browsers can understand.
})

// plugins array - tells Vite which plugins to use during the build process. Each plugin can extend Vite's functionality, such as adding support for React, TypeScript, or other frameworks and tools.