import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

const variablesPath = resolve(__dirname, 'src/assets/scss/_variables.scss').replace(/\\/g, '/')
const mixinsPath = resolve(__dirname, 'src/assets/scss/_mixins.scss').replace(/\\/g, '/')

export default defineConfig({
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        silenceDeprecations: ['import', 'color-functions'],
        additionalData: (content, filepath) => {
          // Don't inject into global SCSS files that manage their own @use rules
          if (filepath.includes('global.scss') || filepath.includes('_reset') || filepath.includes('_animations')) {
            return content
          }
          return `@import "${variablesPath}"; @import "${mixinsPath}";\n` + content
        }
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
})
