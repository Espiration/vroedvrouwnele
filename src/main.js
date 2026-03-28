// src/main.js
import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router/index.js'
import { updateMeta } from './utils/meta.js'
import './assets/scss/global.scss'

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      return { top: 0 }
    }
  },
  ({ router, isClient }) => {
    if (isClient) {
      router.afterEach((to) => {
        updateMeta(to.meta.title, to.meta.description)
        // Move focus to main content for accessibility
        const main = document.getElementById('main-content')
        if (main) {
          main.setAttribute('tabindex', '-1')
          main.focus({ preventScroll: true })
        }
      })
    }
  }
)
