import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { fileURLToPath } from 'url'
import { readdirSync } from 'fs'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

const variablesPath = resolve(__dirname, 'src/assets/scss/_variables.scss').replace(/\\/g, '/')
const mixinsPath = resolve(__dirname, 'src/assets/scss/_mixins.scss').replace(/\\/g, '/')

function getBlogRoutes() {
  try {
    const blogDir = resolve(__dirname, 'src/content/blog')
    return readdirSync(blogDir)
      .filter(f => f.endsWith('.md'))
      .map(f => `/blog/${f.replace('.md', '')}`)
  } catch {
    return []
  }
}

export default defineConfig({
  plugins: [vue()],
  ssgOptions: {
    includedRoutes(paths) {
      // Filter out dynamic route patterns, replace with actual blog slugs
      const staticPaths = paths.filter(p => !p.includes(':'))
      return [...staticPaths, ...getBlogRoutes()]
    },
    formatting: 'minify'
  },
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
