# Vroedvrouw Nele Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a warm, welcoming midwife website for Nele using Vue 3 + SCSS with blog, FAQ, contact form, and smooth animations.

**Architecture:** Vue 3 SPA with Vue Router, built with Vite, outputting a static site via vite-ssg. Content (blog posts, FAQ) authored in Markdown and parsed at build time with markdown-it. Contact form handled by Formspree. Self-hosted Nunito font.

**Tech Stack:** Vue 3 (Composition API), Vite, Vue Router, SCSS, markdown-it, vite-ssg, Formspree

**Spec:** `docs/superpowers/specs/2026-03-28-vrouwvrouw-nele-website-design.md`

---

## File Map

```
public/
  favicon.ico                          # Site favicon (placeholder)

src/
  main.js                             # App entry point, mount Vue app
  App.vue                             # Root component: skip-to-content, Navbar, router-view with transitions, Footer
  assets/
    fonts/
      Nunito-Regular.woff2            # Self-hosted font files
      Nunito-SemiBold.woff2
      Nunito-Bold.woff2
      Nunito-ExtraBold.woff2
    images/
      blog/                           # Blog post images
      placeholder-nele.jpg            # Placeholder photo
      placeholder-hero.jpg            # Placeholder hero background
    scss/
      _variables.scss                 # Colors, fonts, breakpoints, animation tokens
      _mixins.scss                    # Responsive breakpoint mixins
      _animations.scss                # Keyframes and animation classes
      _reset.scss                     # CSS reset / normalize
      global.scss                     # Imports all partials, base typography, global styles
  components/
    layout/
      Navbar.vue                      # Sticky top nav with logo, links, mobile hamburger
      MobileMenu.vue                  # Slide-in mobile menu with focus trap
      Footer.vue                      # Site footer with links, contact, privacy, copyright
    home/
      Hero.vue                        # Hero section with parallax background, headline, CTA
      AboutSnippet.vue                # Short about section with photo + link
      ServicesPreview.vue             # Service cards grid
      BlogPreview.vue                 # Latest 2-3 blog post cards
      ContactSnippet.vue              # Service area + CTA to contact page
    shared/
      AppButton.vue                   # Reusable button (primary, secondary, outline variants)
      ServiceCard.vue                 # Card for service overview
      BlogCard.vue                    # Card for blog post preview
      Accordion.vue                   # Accessible accordion with slide animation
      AnimateOnScroll.vue             # Intersection Observer wrapper for scroll animations
  views/
    Home.vue                          # Homepage assembling all home/ components
    About.vue                         # Over Nele page
    Services.vue                      # Diensten page with detailed service sections
    Blog.vue                          # Blog list page
    BlogPost.vue                      # Individual blog post page
    FAQ.vue                           # FAQ page with Accordion
    Contact.vue                       # Contact form + map + booking link
    Privacy.vue                       # Privacy policy page
    NotFound.vue                      # 404 page
  content/
    blog/
      welkom.md                       # Sample blog post
    faq.md                            # FAQ content in Markdown
  composables/
    useMarkdown.js                    # markdown-it instance and parse helpers
    useBlogPosts.js                   # Load and sort blog posts via import.meta.glob
    useFaq.js                         # Parse FAQ markdown into Q&A pairs
  router/
    index.js                          # Vue Router config with all routes, meta tags, scroll behavior
  utils/
    meta.js                           # Helper to update document title + meta description

.env                                  # VITE_DOCTENA_URL placeholder
.env.example                          # Documented env vars
.gitignore                            # Node modules, dist, .env
index.html                            # Vite HTML entry point
package.json                          # Dependencies and scripts
vite.config.js                        # Vite config with SCSS, vite-ssg, route discovery
```

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `.gitignore`, `.env`, `.env.example`

- [ ] **Step 1: Initialize npm project**

```bash
cd "C:/Users/Coema/Desktop/Vrouwvrouw Nele Website"
npm init -y
```

Then update `package.json` scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite-ssg build",
    "preview": "vite preview"
  }
}
```

- [ ] **Step 2: Install dependencies**

```bash
npm install vue vue-router markdown-it
npm install -D vite @vitejs/plugin-vue sass-embedded vite-ssg
```

- [ ] **Step 3: Create index.html**

```html
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Vroedvrouw Nele — Jouw vertrouwde vroedvrouw in Landen en omgeving">
  <title>Vroedvrouw Nele</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

- [ ] **Step 4: Create vite.config.js**

Initial version (will be updated in Step 6 with vite-ssg config):

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        additionalData: `
          @use "${resolve(__dirname, 'src/assets/scss/_variables.scss').replace(/\\/g, '/')}" as *;
          @use "${resolve(__dirname, 'src/assets/scss/_mixins.scss').replace(/\\/g, '/')}" as *;
        `
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
})
```

- [ ] **Step 5: Create .env and .env.example**

`.env`:
```
VITE_DOCTENA_URL=https://www.doctena.be/placeholder
VITE_FORMSPREE_URL=https://formspree.io/f/placeholder
```

`.env.example`:
```
VITE_DOCTENA_URL=https://www.doctena.be/your-practice-url
VITE_FORMSPREE_URL=https://formspree.io/f/your-form-id
```

- [ ] **Step 6: Create .gitignore**

```
node_modules/
dist/
.env
.DS_Store
*.local
```

- [ ] **Step 7: Verify project runs**

```bash
npx vite --open
```

Expected: Vite dev server starts (page will be blank — no App.vue yet). Ctrl+C to stop.

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json vite.config.js index.html .gitignore .env.example
git commit -m "chore: scaffold Vue 3 + Vite project"
```

---

## Task 2: SCSS Foundation & Self-Hosted Font

**Files:**
- Create: `src/assets/scss/_variables.scss`, `src/assets/scss/_mixins.scss`, `src/assets/scss/_animations.scss`, `src/assets/scss/_reset.scss`, `src/assets/scss/global.scss`
- Create: `src/assets/fonts/` (download Nunito woff2 files)

- [ ] **Step 1: Download Nunito font files**

Download Nunito woff2 files (Regular 400, SemiBold 600, Bold 700, ExtraBold 800) from Google Fonts API and save to `src/assets/fonts/`. Use the google-webfonts-helper or download directly:

```bash
mkdir -p src/assets/fonts
```

Use google-webfonts-helper (https://gwfh.mranftl.com/fonts/nunito) to download woff2 files for weights 400, 600, 700, 800. Alternatively, use curl:

```bash
# Regular 400
curl -o src/assets/fonts/Nunito-Regular.woff2 "https://fonts.gstatic.com/s/nunito/v26/XRXI3I6Li01BKofiOc5wtlZ2di8HDLshRTY9jo7eTWk.woff2"
# SemiBold 600
curl -o src/assets/fonts/Nunito-SemiBold.woff2 "https://fonts.gstatic.com/s/nunito/v26/XRXI3I6Li01BKofiOc5wtlZ2di8HDOcvRTY9jo7eTWk.woff2"
# Bold 700
curl -o src/assets/fonts/Nunito-Bold.woff2 "https://fonts.gstatic.com/s/nunito/v26/XRXI3I6Li01BKofiOc5wtlZ2di8HDN4vRTY9jo7eTWk.woff2"
# ExtraBold 800
curl -o src/assets/fonts/Nunito-ExtraBold.woff2 "https://fonts.gstatic.com/s/nunito/v26/XRXI3I6Li01BKofiOc5wtlZ2di8HDLkvRTY9jo7eTWk.woff2"
```

**Note:** These URLs may change over time. If they fail, use the google-webfonts-helper site instead. Place files as:
- `src/assets/fonts/Nunito-Regular.woff2`
- `src/assets/fonts/Nunito-SemiBold.woff2`
- `src/assets/fonts/Nunito-Bold.woff2`
- `src/assets/fonts/Nunito-ExtraBold.woff2`

- [ ] **Step 2: Create _variables.scss**

```scss
// Colors
$color-primary: #C4918E;       // Dusty rose
$color-secondary: #A8BBA0;     // Soft sage green
$color-accent: #D4A085;        // Warm terracotta
$color-background: #FAF7F4;    // Warm off-white
$color-text: #3D3535;          // Soft charcoal
$color-white: #FFFFFF;

// Typography
$font-family: 'Nunito', sans-serif;
$font-weight-regular: 400;
$font-weight-semibold: 600;
$font-weight-bold: 700;
$font-weight-extrabold: 800;

// Breakpoints
$breakpoint-tablet: 768px;
$breakpoint-desktop: 1024px;

// Animation tokens
$transition-hover: 200ms ease;
$transition-scroll-reveal: 600ms cubic-bezier(0.4, 0, 0.2, 1);
$transition-page: 300ms ease-in-out;
$transition-accordion: 300ms ease;
$parallax-max-offset: 30px;

// Layout
$max-width: 1200px;
$nav-height: 72px;
```

- [ ] **Step 3: Create _mixins.scss**

```scss
@mixin tablet {
  @media (min-width: $breakpoint-tablet) {
    @content;
  }
}

@mixin desktop {
  @media (min-width: $breakpoint-desktop) {
    @content;
  }
}

@mixin container {
  width: 100%;
  max-width: $max-width;
  margin: 0 auto;
  padding: 0 1.5rem;

  @include tablet {
    padding: 0 2rem;
  }
}
```

- [ ] **Step 4: Create _animations.scss**

```scss
// Scroll reveal animations
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fade-in-up {
  animation: fadeInUp $transition-scroll-reveal both;
}

.animate-fade-in {
  animation: fadeIn $transition-scroll-reveal both;
}

// Page transitions
.page-enter-active,
.page-leave-active {
  transition: opacity $transition-page, transform $transition-page;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
```

- [ ] **Step 5: Create _reset.scss**

```scss
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

img,
picture,
svg {
  display: block;
  max-width: 100%;
}

input,
button,
textarea,
select {
  font: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}

ul, ol {
  list-style: none;
}
```

- [ ] **Step 6: Create global.scss**

```scss
@use 'reset';
@use 'variables' as *;
@use 'animations';

// Font face declarations
@font-face {
  font-family: 'Nunito';
  src: url('@/assets/fonts/Nunito-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Nunito';
  src: url('@/assets/fonts/Nunito-SemiBold.woff2') format('woff2');
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Nunito';
  src: url('@/assets/fonts/Nunito-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Nunito';
  src: url('@/assets/fonts/Nunito-ExtraBold.woff2') format('woff2');
  font-weight: 800;
  font-style: normal;
  font-display: swap;
}

body {
  font-family: $font-family;
  font-weight: $font-weight-regular;
  color: $color-text;
  background-color: $color-background;
  line-height: 1.6;
}

h1, h2, h3, h4, h5, h6 {
  font-weight: $font-weight-extrabold;
  line-height: 1.2;
}

h1 { font-size: 2.5rem; }
h2 { font-size: 2rem; }
h3 { font-size: 1.5rem; }
h4 { font-size: 1.25rem; }

p {
  margin-bottom: 1rem;
}

// Skip to content link
.skip-to-content {
  position: absolute;
  top: -100%;
  left: 1rem;
  padding: 0.5rem 1rem;
  background: $color-accent;
  color: $color-white;
  border-radius: 0 0 4px 4px;
  z-index: 1000;
  font-weight: $font-weight-bold;

  &:focus {
    top: 0;
  }
}
```

- [ ] **Step 7: Commit**

```bash
git add src/assets/
git commit -m "feat: add SCSS foundation with variables, mixins, animations, and self-hosted Nunito font"
```

---

## Task 3: App Shell — Main Entry, Router, App.vue

**Files:**
- Create: `src/main.js`, `src/App.vue`, `src/router/index.js`, `src/utils/meta.js`
- Create: All view files as stubs (one-liner placeholders)

- [ ] **Step 1: Create meta.js utility**

```js
// src/utils/meta.js
export function updateMeta(title, description) {
  document.title = title ? `${title} | Vroedvrouw Nele` : 'Vroedvrouw Nele'

  const metaDesc = document.querySelector('meta[name="description"]')
  if (metaDesc && description) {
    metaDesc.setAttribute('content', description)
  }
}
```

- [ ] **Step 2: Create stub views**

Create each view file with a minimal template so routes resolve. Example for each:

`src/views/Home.vue`:
```vue
<template>
  <main id="main-content" class="home">
    <h1>Home</h1>
  </main>
</template>
```

`src/views/About.vue`:
```vue
<template>
  <main id="main-content" class="about">
    <h1>Over Nele</h1>
  </main>
</template>
```

`src/views/Services.vue`:
```vue
<template>
  <main id="main-content" class="services">
    <h1>Diensten</h1>
  </main>
</template>
```

`src/views/Blog.vue`:
```vue
<template>
  <main id="main-content" class="blog">
    <h1>Blog</h1>
  </main>
</template>
```

`src/views/BlogPost.vue`:
```vue
<template>
  <main id="main-content" class="blog-post">
    <h1>Blog Post</h1>
  </main>
</template>
```

`src/views/FAQ.vue`:
```vue
<template>
  <main id="main-content" class="faq">
    <h1>Veelgestelde vragen</h1>
  </main>
</template>
```

`src/views/Contact.vue`:
```vue
<template>
  <main id="main-content" class="contact">
    <h1>Contact</h1>
  </main>
</template>
```

`src/views/Privacy.vue`:
```vue
<template>
  <main id="main-content" class="privacy">
    <h1>Privacybeleid</h1>
  </main>
</template>
```

`src/views/NotFound.vue`:
```vue
<template>
  <main id="main-content" class="not-found">
    <div class="not-found__content">
      <h1>Oeps!</h1>
      <p>Deze pagina bestaat niet.</p>
      <router-link to="/" class="not-found__link">Terug naar home</router-link>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;

  &__content {
    max-width: 480px;
  }

  &__link {
    display: inline-block;
    margin-top: 1.5rem;
    padding: 0.75rem 2rem;
    background: $color-accent;
    color: $color-white;
    border-radius: 8px;
    font-weight: $font-weight-bold;
    transition: opacity $transition-hover;

    &:hover {
      opacity: 0.9;
    }
  }
}
</style>
```

- [ ] **Step 3: Create router/index.js**

The routes are exported for vite-ssg to use in `main.js`. The `setupRouter` function is available if needed but vite-ssg handles router creation internally.

```js
// src/router/index.js

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: {
      title: null,
      description: 'Vroedvrouw Nele — Jouw vertrouwde vroedvrouw in Landen en omgeving. Prenatale en postnatale begeleiding, EHBK lessen en meer.'
    }
  },
  {
    path: '/over',
    name: 'Over Nele',
    component: () => import('@/views/About.vue'),
    meta: {
      title: 'Over Nele',
      description: 'Leer Nele kennen — haar achtergrond, ervaring en aanpak als vroedvrouw.'
    }
  },
  {
    path: '/diensten',
    name: 'Diensten',
    component: () => import('@/views/Services.vue'),
    meta: {
      title: 'Diensten',
      description: 'Prenatale begeleiding, postnatale begeleiding, zwangerschapsverlies en EHBK lessen.'
    }
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('@/views/Blog.vue'),
    meta: {
      title: 'Blog',
      description: 'Tips en artikels over zwangerschap, bevalling en ouderschap.'
    }
  },
  {
    path: '/blog/:slug',
    name: 'BlogPost',
    component: () => import('@/views/BlogPost.vue'),
    meta: {
      title: 'Blog',
      description: ''
    }
  },
  {
    path: '/faq',
    name: 'FAQ',
    component: () => import('@/views/FAQ.vue'),
    meta: {
      title: 'Veelgestelde vragen',
      description: 'Antwoorden op veelgestelde vragen over vroedvrouwzorg.'
    }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/Contact.vue'),
    meta: {
      title: 'Contact',
      description: 'Neem contact op met Vroedvrouw Nele in Landen en omgeving.'
    }
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: () => import('@/views/Privacy.vue'),
    meta: {
      title: 'Privacybeleid',
      description: 'Privacybeleid van Vroedvrouw Nele.'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
    meta: {
      title: 'Pagina niet gevonden',
      description: ''
    }
  }
]

export function setupRouter() {
  const router = createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      return { top: 0 }
    }
  })

  router.afterEach((to) => {
    if (!import.meta.env.SSR) {
      updateMeta(to.meta.title, to.meta.description)
    }
  })

  return router
}

export { routes }
```

- [ ] **Step 4: Create App.vue**

```vue
<template>
  <a href="#main-content" class="skip-to-content">Ga naar inhoud</a>
  <Navbar />
  <router-view v-slot="{ Component }">
    <Transition name="page" mode="out-in">
      <component :is="Component" />
    </Transition>
  </router-view>
  <Footer />
</template>

<script setup>
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
</script>
```

**Note:** Navbar and Footer don't exist yet — create minimal stubs:

`src/components/layout/Navbar.vue`:
```vue
<template>
  <header class="navbar">
    <nav class="navbar__inner">
      <router-link to="/" class="navbar__logo">Vroedvrouw Nele</router-link>
    </nav>
  </header>
</template>

<style lang="scss" scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: $color-background;
  border-bottom: 1px solid rgba($color-primary, 0.2);

  &__inner {
    @include container;
    display: flex;
    align-items: center;
    height: $nav-height;
  }

  &__logo {
    font-weight: $font-weight-extrabold;
    font-size: 1.25rem;
    color: $color-text;
  }
}
</style>
```

`src/components/layout/Footer.vue`:
```vue
<template>
  <footer class="footer">
    <div class="footer__inner">
      <p>&copy; {{ new Date().getFullYear() }} Vroedvrouw Nele</p>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  background: darken($color-background, 3%);
  padding: 2rem 0;
  margin-top: 4rem;

  &__inner {
    @include container;
    text-align: center;
    color: $color-text;
    font-size: 0.875rem;
  }
}
</style>
```

- [ ] **Step 5: Create main.js for vite-ssg**

```js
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
```

- [ ] **Step 6: Update vite.config.js for vite-ssg route discovery**

Replace the vite.config.js from Step 4 with this complete version:

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { readdirSync } from 'fs'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// Discover blog post slugs for static generation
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
      return [...paths, ...getBlogRoutes()]
    },
    formatting: 'minify'
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        additionalData: `
          @use "${resolve(__dirname, 'src/assets/scss/_variables.scss').replace(/\\/g, '/')}" as *;
          @use "${resolve(__dirname, 'src/assets/scss/_mixins.scss').replace(/\\/g, '/')}" as *;
        `
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
})
```

- [ ] **Step 7: Verify the app runs**

```bash
npx vite
```

Expected: Dev server starts, navigating to localhost shows "Home" heading with Nunito font, navbar with logo, footer with copyright. Navigate to `/over`, `/diensten`, etc. — each shows its stub heading. Page transitions animate. `/nonexistent` shows the 404 page.

- [ ] **Step 8: Commit**

```bash
git add src/ vite.config.js
git commit -m "feat: add app shell with router, views stubs, navbar and footer stubs"
```

---

## Task 4: Shared Components — AppButton, AnimateOnScroll

**Files:**
- Create: `src/components/shared/AppButton.vue`, `src/components/shared/AnimateOnScroll.vue`

- [ ] **Step 1: Create AppButton.vue**

```vue
<template>
  <component
    :is="to ? 'router-link' : href ? 'a' : 'button'"
    :to="to"
    :href="href"
    :target="href ? '_blank' : undefined"
    :rel="href ? 'noopener noreferrer' : undefined"
    :type="!to && !href ? type : undefined"
    :disabled="disabled"
    class="btn"
    :class="[`btn--${variant}`, { 'btn--disabled': disabled }]"
  >
    <slot />
  </component>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'outline'].includes(v)
  },
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false }
})
</script>

<style lang="scss" scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 2rem;
  border: 2px solid transparent;
  border-radius: 8px;
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: 1rem;
  cursor: pointer;
  transition: all $transition-hover;
  text-decoration: none;

  &--primary {
    background: $color-accent;
    color: $color-white;

    &:hover { opacity: 0.9; transform: translateY(-1px); }
  }

  &--secondary {
    background: $color-secondary;
    color: $color-white;

    &:hover { opacity: 0.9; transform: translateY(-1px); }
  }

  &--outline {
    background: transparent;
    border-color: $color-accent;
    color: $color-accent;

    &:hover { background: $color-accent; color: $color-white; }
  }

  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }
}
</style>
```

- [ ] **Step 2: Create AnimateOnScroll.vue**

```vue
<template>
  <div ref="el" :class="{ 'aos-hidden': !visible }">
    <slot />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  animation: { type: String, default: 'animate-fade-in-up' },
  threshold: { type: Number, default: 0.15 },
  delay: { type: Number, default: 0 }
})

const el = ref(null)
// Default to visible during SSR so prerendered HTML is not invisible
const visible = ref(import.meta.env.SSR)
let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          visible.value = true
          el.value?.classList.add(props.animation)
        }, props.delay)
        observer.unobserve(entry.target)
      }
    },
    { threshold: props.threshold }
  )

  if (el.value) observer.observe(el.value)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<style lang="scss" scoped>
.aos-hidden {
  opacity: 0;
}
</style>
```

- [ ] **Step 3: Verify components work**

Temporarily use AnimateOnScroll in Home.vue stub to confirm scroll animation triggers:

```vue
<template>
  <main id="main-content" class="home">
    <div style="height: 100vh"></div>
    <AnimateOnScroll>
      <h1>Home</h1>
    </AnimateOnScroll>
  </main>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
</script>
```

Expected: "Home" heading fades in when scrolled into view. Revert the test after verifying.

- [ ] **Step 4: Commit**

```bash
git add src/components/shared/
git commit -m "feat: add AppButton and AnimateOnScroll shared components"
```

---

## Task 5: Navbar & Mobile Menu

**Files:**
- Modify: `src/components/layout/Navbar.vue`
- Create: `src/components/layout/MobileMenu.vue`

- [ ] **Step 1: Create MobileMenu.vue**

```vue
<template>
  <Teleport to="body">
    <Transition name="overlay">
      <div
        v-if="open"
        class="overlay"
        @click="$emit('close')"
        aria-hidden="true"
      />
    </Transition>
    <Transition name="menu">
      <nav
        v-if="open"
        ref="menuRef"
        class="mobile-menu"
        role="dialog"
        aria-label="Navigatiemenu"
        @keydown.escape="$emit('close')"
      >
        <div class="mobile-menu__header">
          <span class="mobile-menu__logo">Vroedvrouw Nele</span>
          <button
            class="mobile-menu__close"
            @click="$emit('close')"
            aria-label="Menu sluiten"
          >
            &times;
          </button>
        </div>
        <ul class="mobile-menu__links">
          <li v-for="link in links" :key="link.to">
            <router-link :to="link.to" @click="$emit('close')">
              {{ link.label }}
            </router-link>
          </li>
        </ul>
        <AppButton
          :href="doctenaUrl"
          variant="primary"
          class="mobile-menu__cta"
        >
          Afspraak maken
        </AppButton>
      </nav>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, onUnmounted, nextTick } from 'vue'
import AppButton from '@/components/shared/AppButton.vue'

const props = defineProps({
  open: Boolean,
  links: Array
})

defineEmits(['close'])

const doctenaUrl = import.meta.env.VITE_DOCTENA_URL || '#'
const menuRef = ref(null)

// Focus trap: keep Tab/Shift+Tab within the menu
function handleKeydown(e) {
  if (e.key !== 'Tab' || !menuRef.value) return

  const focusable = menuRef.value.querySelectorAll(
    'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
  )
  if (!focusable.length) return

  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

// Lock body scroll when open
watch(() => props.open, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''

  if (isOpen) {
    nextTick(() => {
      const firstLink = menuRef.value?.querySelector('a, button')
      firstLink?.focus()
    })
    document.addEventListener('keydown', handleKeydown)
  } else {
    document.removeEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style lang="scss" scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 200;
}

.mobile-menu {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(320px, 85vw);
  background: $color-background;
  z-index: 201;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.1);

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }

  &__logo {
    font-weight: $font-weight-extrabold;
    font-size: 1.125rem;
  }

  &__close {
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: $color-text;
    line-height: 1;
  }

  &__links {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;

    a {
      display: block;
      padding: 0.75rem 0;
      font-weight: $font-weight-semibold;
      font-size: 1.125rem;
      border-bottom: 1px solid rgba($color-primary, 0.15);
      transition: color $transition-hover;

      &:hover, &.router-link-active {
        color: $color-accent;
      }
    }
  }

  &__cta {
    margin-top: auto;
    width: 100%;
    text-align: center;
  }
}

// Transitions
.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 300ms ease;
}
.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}

.menu-enter-active,
.menu-leave-active {
  transition: transform 300ms ease;
}
.menu-enter-from,
.menu-leave-to {
  transform: translateX(100%);
}
</style>
```

- [ ] **Step 2: Update Navbar.vue**

```vue
<template>
  <header class="navbar">
    <nav class="navbar__inner">
      <router-link to="/" class="navbar__logo">Vroedvrouw Nele</router-link>

      <ul class="navbar__links">
        <li v-for="link in links" :key="link.to">
          <router-link :to="link.to">{{ link.label }}</router-link>
        </li>
      </ul>

      <AppButton
        :href="doctenaUrl"
        variant="primary"
        class="navbar__cta"
      >
        Afspraak maken
      </AppButton>

      <button
        class="navbar__hamburger"
        @click="menuOpen = true"
        aria-label="Menu openen"
      >
        <span /><span /><span />
      </button>
    </nav>

    <MobileMenu
      :open="menuOpen"
      :links="links"
      @close="menuOpen = false"
    />
  </header>
</template>

<script setup>
import { ref } from 'vue'
import AppButton from '@/components/shared/AppButton.vue'
import MobileMenu from './MobileMenu.vue'

const menuOpen = ref(false)
const doctenaUrl = import.meta.env.VITE_DOCTENA_URL || '#'

const links = [
  { to: '/', label: 'Home' },
  { to: '/over', label: 'Over Nele' },
  { to: '/diensten', label: 'Diensten' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' }
]
</script>

<style lang="scss" scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba($color-background, 0.95);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba($color-primary, 0.15);

  &__inner {
    @include container;
    display: flex;
    align-items: center;
    height: $nav-height;
    gap: 2rem;
  }

  &__logo {
    font-weight: $font-weight-extrabold;
    font-size: 1.25rem;
    color: $color-text;
    white-space: nowrap;
  }

  &__links {
    display: none;
    gap: 1.5rem;
    margin-left: auto;

    @include desktop {
      display: flex;
    }

    a {
      font-weight: $font-weight-semibold;
      transition: color $transition-hover;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        bottom: -4px;
        left: 0;
        width: 0;
        height: 2px;
        background: $color-accent;
        transition: width $transition-hover;
      }

      &:hover, &.router-link-active {
        color: $color-accent;

        &::after { width: 100%; }
      }
    }
  }

  &__cta {
    display: none;
    margin-left: 0.5rem;

    @include desktop {
      display: inline-flex;
    }
  }

  &__hamburger {
    display: flex;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    margin-left: auto;

    @include desktop {
      display: none;
    }

    span {
      display: block;
      width: 24px;
      height: 2px;
      background: $color-text;
      border-radius: 2px;
    }
  }
}
</style>
```

- [ ] **Step 3: Verify navbar and mobile menu**

```bash
npx vite
```

Expected: Desktop shows logo, nav links, and "Afspraak maken" button. Resize to mobile — hamburger appears, links/CTA hide. Click hamburger — slide-in menu appears with overlay. Click a link or press Escape — menu closes. Active route is highlighted.

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/
git commit -m "feat: add responsive navbar with mobile slide-in menu"
```

---

## Task 6: Footer

**Files:**
- Modify: `src/components/layout/Footer.vue`

- [ ] **Step 1: Update Footer.vue**

```vue
<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__brand">
        <h3 class="footer__logo">Vroedvrouw Nele</h3>
        <p class="footer__tagline">Jouw vertrouwde vroedvrouw in Landen en omgeving</p>
      </div>

      <div class="footer__links">
        <h4>Navigatie</h4>
        <ul>
          <li v-for="link in links" :key="link.to">
            <router-link :to="link.to">{{ link.label }}</router-link>
          </li>
        </ul>
      </div>

      <div class="footer__contact">
        <h4>Contact</h4>
        <p>Landen en omgeving</p>
        <p>Gingelom, Tienen, Glabbeek, Linter, Zoutleeuw, Hoegaarden</p>
      </div>
    </div>

    <div class="footer__bottom">
      <p>&copy; {{ new Date().getFullYear() }} Vroedvrouw Nele</p>
      <router-link to="/privacy">Privacybeleid</router-link>
    </div>
  </footer>
</template>

<script setup>
const links = [
  { to: '/', label: 'Home' },
  { to: '/over', label: 'Over Nele' },
  { to: '/diensten', label: 'Diensten' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' }
]
</script>

<style lang="scss" scoped>
.footer {
  background: darken($color-background, 3%);
  margin-top: 4rem;
  padding: 3rem 0 0;

  &__inner {
    @include container;
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    padding-bottom: 2rem;

    @include tablet {
      grid-template-columns: 2fr 1fr 1.5fr;
    }
  }

  &__logo {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
  }

  &__tagline {
    color: rgba($color-text, 0.7);
    font-size: 0.9rem;
  }

  h4 {
    font-size: 1rem;
    font-weight: $font-weight-bold;
    margin-bottom: 0.75rem;
  }

  &__links ul {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    a {
      font-size: 0.9rem;
      transition: color $transition-hover;

      &:hover { color: $color-accent; }
    }
  }

  &__contact p {
    font-size: 0.9rem;
    color: rgba($color-text, 0.7);
    margin-bottom: 0.25rem;
  }

  &__bottom {
    @include container;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1.5rem;
    padding-bottom: 1.5rem;
    border-top: 1px solid rgba($color-primary, 0.15);
    font-size: 0.8rem;
    color: rgba($color-text, 0.6);

    a {
      transition: color $transition-hover;
      &:hover { color: $color-accent; }
    }
  }
}
</style>
```

- [ ] **Step 2: Verify footer**

Expected: Footer shows brand, navigation links, contact info, and bottom bar with copyright + privacy link.

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/Footer.vue
git commit -m "feat: add full footer with navigation, contact info, and privacy link"
```

---

## Task 7: Content Composables — Markdown, Blog, FAQ

**Files:**
- Create: `src/composables/useMarkdown.js`, `src/composables/useBlogPosts.js`, `src/composables/useFaq.js`
- Create: `src/content/blog/welkom.md`, `src/content/faq.md`

- [ ] **Step 1: Create sample blog post**

`src/content/blog/welkom.md`:
```markdown
---
title: "Welkom op mijn blog"
date: 2026-03-28
excerpt: "Een korte introductie over deze blog en wat je hier kan verwachten."
---

Welkom! Ik ben Nele, vroedvrouw in Landen en omgeving. Op deze blog deel ik tips, ervaringen en informatie over zwangerschap, bevalling en de eerste weken met je baby.

## Wat kan je hier verwachten?

- Praktische tips voor aanstaande ouders
- Informatie over prenatale en postnatale zorg
- Antwoorden op veelgestelde vragen

Heb je een vraag of suggestie? Neem gerust [contact](/contact) op!
```

- [ ] **Step 2: Create FAQ content**

`src/content/faq.md`:
```markdown
## Wanneer neem ik best contact op met een vroedvrouw?

Je kan al tijdens de eerste weken van je zwangerschap contact opnemen. Hoe vroeger, hoe beter — zo kunnen we samen een plan opstellen voor je prenatale begeleiding.

## Wat gebeurt er tijdens een prenatale consultatie?

Tijdens een consultatie bespreken we hoe het met je gaat, controleren we de groei van je baby, en nemen we de tijd om al je vragen te beantwoorden. Het is een rustig en persoonlijk moment.

## Komt de vroedvrouw ook aan huis?

Ja, zowel prenatale als postnatale consultaties kunnen bij jou thuis plaatsvinden. Ik ben actief in Landen, Gingelom, Tienen, Glabbeek, Linter, Zoutleeuw en Hoegaarden.

## Wat kost een consultatie?

Vroedvrouwzorg wordt grotendeels terugbetaald door het ziekenfonds. Neem contact op voor meer informatie over de tarieven.

## Wat zijn EHBK lessen?

EHBK staat voor Eerste Hulp Bij Kinderen. In deze lessen leer je hoe je moet reageren bij noodsituaties met baby's en jonge kinderen, zoals verslikking, koorts, of een val.
```

- [ ] **Step 3: Create useMarkdown.js**

```js
// src/composables/useMarkdown.js
import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true
})

export function renderMarkdown(content) {
  return md.render(content)
}

export function useMarkdown() {
  return { renderMarkdown }
}
```

- [ ] **Step 4: Create useBlogPosts.js**

```js
// src/composables/useBlogPosts.js

// Import all blog markdown files at build time
const blogModules = import.meta.glob('@/content/blog/*.md', {
  query: '?raw',
  eager: true
})

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { meta: {}, content: raw }

  const meta = {}
  match[1].split('\n').forEach(line => {
    const [key, ...rest] = line.split(':')
    if (key && rest.length) {
      let value = rest.join(':').trim()
      // Remove surrounding quotes
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1)
      }
      meta[key.trim()] = value
    }
  })

  return { meta, content: match[2] }
}

export function useBlogPosts() {
  const posts = Object.entries(blogModules).map(([path, mod]) => {
    const slug = path.split('/').pop().replace('.md', '')
    const { meta, content } = parseFrontmatter(mod.default || mod)

    return {
      slug,
      title: meta.title || slug,
      date: meta.date || '',
      excerpt: meta.excerpt || '',
      image: meta.image || null,
      content
    }
  })

  // Sort by date descending
  posts.sort((a, b) => (b.date || '').localeCompare(a.date || ''))

  return { posts }
}

export function useBlogPost(slug) {
  const { posts } = useBlogPosts()
  return posts.find(p => p.slug === slug) || null
}
```

- [ ] **Step 5: Create useFaq.js**

```js
// src/composables/useFaq.js
import faqRaw from '@/content/faq.md?raw'
import { renderMarkdown } from './useMarkdown.js'

export function useFaq() {
  const sections = faqRaw.split(/^## /m).filter(Boolean)

  const items = sections.map(section => {
    const [question, ...rest] = section.split('\n')
    const answer = renderMarkdown(rest.join('\n').trim())
    return {
      question: question.trim(),
      answer
    }
  })

  return { items }
}
```

- [ ] **Step 6: Commit**

```bash
git add src/composables/ src/content/
git commit -m "feat: add content composables for markdown, blog posts, and FAQ"
```

---

## Task 8: Shared Components — ServiceCard, BlogCard, Accordion

**Files:**
- Create: `src/components/shared/ServiceCard.vue`, `src/components/shared/BlogCard.vue`, `src/components/shared/Accordion.vue`

- [ ] **Step 1: Create ServiceCard.vue**

```vue
<template>
  <div class="service-card">
    <div class="service-card__icon" v-html="icon" />
    <h3 class="service-card__title">{{ title }}</h3>
    <p class="service-card__description">{{ description }}</p>
    <router-link :to="to" class="service-card__link">
      Meer info &rarr;
    </router-link>
  </div>
</template>

<script setup>
defineProps({
  icon: String,
  title: String,
  description: String,
  to: { type: String, default: '/diensten' }
})
</script>

<style lang="scss" scoped>
.service-card {
  background: $color-white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition: transform $transition-hover, box-shadow $transition-hover;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }

  &__icon {
    font-size: 2rem;
    margin-bottom: 1rem;
  }

  &__title {
    font-size: 1.25rem;
    margin-bottom: 0.75rem;
  }

  &__description {
    color: rgba($color-text, 0.7);
    font-size: 0.95rem;
    margin-bottom: 1rem;
  }

  &__link {
    color: $color-accent;
    font-weight: $font-weight-bold;
    font-size: 0.9rem;
    transition: color $transition-hover;

    &:hover { color: darken($color-accent, 10%); }
  }
}
</style>
```

- [ ] **Step 2: Create BlogCard.vue**

```vue
<template>
  <article class="blog-card">
    <div class="blog-card__body">
      <time class="blog-card__date" :datetime="date">{{ formattedDate }}</time>
      <h3 class="blog-card__title">
        <router-link :to="`/blog/${slug}`">{{ title }}</router-link>
      </h3>
      <p class="blog-card__excerpt">{{ excerpt }}</p>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  slug: String,
  title: String,
  date: String,
  excerpt: String
})

const formattedDate = computed(() => {
  if (!props.date) return ''
  return new Date(props.date).toLocaleDateString('nl-BE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})
</script>

<style lang="scss" scoped>
.blog-card {
  background: $color-white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition: transform $transition-hover, box-shadow $transition-hover;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }

  &__body {
    padding: 1.5rem;
  }

  &__date {
    font-size: 0.8rem;
    color: rgba($color-text, 0.5);
    font-weight: $font-weight-semibold;
  }

  &__title {
    font-size: 1.125rem;
    margin: 0.5rem 0;

    a {
      transition: color $transition-hover;
      &:hover { color: $color-accent; }
    }
  }

  &__excerpt {
    font-size: 0.9rem;
    color: rgba($color-text, 0.7);
    line-height: 1.5;
  }
}
</style>
```

- [ ] **Step 3: Create Accordion.vue**

```vue
<template>
  <div class="accordion">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="accordion__item"
    >
      <button
        class="accordion__trigger"
        :aria-expanded="openIndex === index"
        :aria-controls="`accordion-panel-${index}`"
        @click="toggle(index)"
      >
        <span>{{ item.question }}</span>
        <span class="accordion__icon" :class="{ 'accordion__icon--open': openIndex === index }">
          +
        </span>
      </button>
      <div
        :id="`accordion-panel-${index}`"
        role="region"
        class="accordion__panel"
        :class="{ 'accordion__panel--open': openIndex === index }"
      >
        <div class="accordion__content" v-html="item.answer" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  items: {
    type: Array,
    required: true
    // Each item: { question: string, answer: string (HTML) }
  }
})

const openIndex = ref(null)

function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<style lang="scss" scoped>
.accordion {
  &__item {
    border-bottom: 1px solid rgba($color-primary, 0.15);
  }

  &__trigger {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 0;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.1rem;
    font-weight: $font-weight-bold;
    color: $color-text;
    text-align: left;
    gap: 1rem;
    transition: color $transition-hover;

    &:hover { color: $color-accent; }
  }

  &__icon {
    font-size: 1.5rem;
    transition: transform $transition-accordion;
    flex-shrink: 0;

    &--open {
      transform: rotate(45deg);
    }
  }

  &__panel {
    max-height: 0;
    overflow: hidden;
    transition: max-height $transition-accordion;

    &--open {
      max-height: 2000px;
    }
  }

  &__content {
    padding: 0 0 1.25rem;
    color: rgba($color-text, 0.8);
    line-height: 1.7;

    :deep(p) {
      margin-bottom: 0.75rem;
    }

    :deep(ul) {
      padding-left: 1.5rem;
      list-style: disc;
    }
  }
}
</style>
```

- [ ] **Step 4: Commit**

```bash
git add src/components/shared/
git commit -m "feat: add ServiceCard, BlogCard, and Accordion shared components"
```

---

## Task 9: Homepage

**Files:**
- Create: `src/components/home/Hero.vue`, `src/components/home/AboutSnippet.vue`, `src/components/home/ServicesPreview.vue`, `src/components/home/BlogPreview.vue`, `src/components/home/ContactSnippet.vue`
- Modify: `src/views/Home.vue`

- [ ] **Step 1: Create Hero.vue**

```vue
<template>
  <section class="hero">
    <div class="hero__background" ref="bgRef" />
    <div class="hero__content">
      <h1 class="hero__title">Jouw vertrouwde vroedvrouw in Landen en omgeving</h1>
      <p class="hero__subtitle">
        Persoonlijke begeleiding voor, tijdens en na je zwangerschap.
        Met aandacht, warmte en ervaring.
      </p>
      <AppButton :href="doctenaUrl" variant="primary" class="hero__cta">
        Afspraak maken
      </AppButton>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AppButton from '@/components/shared/AppButton.vue'

const doctenaUrl = import.meta.env.VITE_DOCTENA_URL || '#'
const bgRef = ref(null)

function handleScroll() {
  if (!bgRef.value) return
  const offset = Math.min(window.scrollY * 0.3, 30)
  bgRef.value.style.transform = `translateY(${offset}px)`
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style lang="scss" scoped>
.hero {
  position: relative;
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  &__background {
    position: absolute;
    inset: -30px 0 0 0;
    background: linear-gradient(
      135deg,
      rgba($color-primary, 0.15) 0%,
      rgba($color-secondary, 0.1) 50%,
      rgba($color-accent, 0.1) 100%
    );
    z-index: 0;
  }

  &__content {
    @include container;
    position: relative;
    z-index: 1;
    text-align: center;
    max-width: 700px;
    padding: 4rem 1.5rem;
  }

  &__title {
    font-size: 2rem;
    margin-bottom: 1.25rem;
    color: $color-text;

    @include tablet {
      font-size: 2.75rem;
    }

    @include desktop {
      font-size: 3.25rem;
    }
  }

  &__subtitle {
    font-size: 1.1rem;
    color: rgba($color-text, 0.75);
    margin-bottom: 2rem;
    line-height: 1.6;

    @include tablet {
      font-size: 1.25rem;
    }
  }
}
</style>
```

- [ ] **Step 2: Create AboutSnippet.vue**

```vue
<template>
  <section class="about-snippet">
    <AnimateOnScroll>
      <div class="about-snippet__inner">
        <div class="about-snippet__image">
          <div class="about-snippet__placeholder">Foto Nele</div>
        </div>
        <div class="about-snippet__text">
          <h2>Over Nele</h2>
          <p>
            Ik ben Nele, vroedvrouw met passie voor persoonlijke zorg.
            Ik geloof dat elke zwangerschap uniek is en verdient begeleid te worden
            met aandacht, warmte en respect.
          </p>
          <AppButton to="/over" variant="outline">Meer over mij</AppButton>
        </div>
      </div>
    </AnimateOnScroll>
  </section>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import AppButton from '@/components/shared/AppButton.vue'
</script>

<style lang="scss" scoped>
.about-snippet {
  padding: 5rem 0;

  &__inner {
    @include container;
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    align-items: center;

    @include tablet {
      grid-template-columns: 1fr 1.5fr;
      gap: 3rem;
    }
  }

  &__placeholder {
    background: rgba($color-primary, 0.15);
    border-radius: 16px;
    aspect-ratio: 3/4;
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba($color-text, 0.4);
    font-weight: $font-weight-semibold;
  }

  &__text {
    h2 { margin-bottom: 1rem; }
    p { color: rgba($color-text, 0.75); margin-bottom: 1.5rem; }
  }
}
</style>
```

- [ ] **Step 3: Create ServicesPreview.vue**

```vue
<template>
  <section class="services-preview">
    <div class="services-preview__inner">
      <AnimateOnScroll>
        <h2 class="services-preview__title">Diensten</h2>
      </AnimateOnScroll>
      <div class="services-preview__grid">
        <AnimateOnScroll
          v-for="(service, i) in services"
          :key="service.title"
          :delay="i * 100"
        >
          <ServiceCard v-bind="service" />
        </AnimateOnScroll>
      </div>
    </div>
  </section>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import ServiceCard from '@/components/shared/ServiceCard.vue'

const services = [
  {
    icon: '🤰',
    title: 'Prenatale begeleiding',
    description: 'Persoonlijke opvolging en begeleiding tijdens je zwangerschap.',
    to: '/diensten'
  },
  {
    icon: '👶',
    title: 'Postnatale begeleiding',
    description: 'Ondersteuning en zorg voor jou en je baby na de bevalling.',
    to: '/diensten'
  },
  {
    icon: '💛',
    title: 'Zwangerschapsverlies',
    description: 'Begeleiding en steun bij het verlies van een zwangerschap.',
    to: '/diensten'
  },
  {
    icon: '🩹',
    title: 'EHBK lessen',
    description: 'Eerste Hulp Bij Kinderen — leer reageren bij noodsituaties.',
    to: '/diensten'
  }
]
</script>

<style lang="scss" scoped>
.services-preview {
  padding: 5rem 0;
  background: rgba($color-secondary, 0.08);

  &__inner {
    @include container;
  }

  &__title {
    text-align: center;
    margin-bottom: 2.5rem;
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;

    @include tablet {
      grid-template-columns: repeat(2, 1fr);
    }

    @include desktop {
      grid-template-columns: repeat(4, 1fr);
    }
  }
}
</style>
```

- [ ] **Step 4: Create BlogPreview.vue**

```vue
<template>
  <section class="blog-preview" v-if="latestPosts.length">
    <div class="blog-preview__inner">
      <AnimateOnScroll>
        <h2 class="blog-preview__title">Laatste berichten</h2>
      </AnimateOnScroll>
      <div class="blog-preview__grid">
        <AnimateOnScroll
          v-for="(post, i) in latestPosts"
          :key="post.slug"
          :delay="i * 100"
        >
          <BlogCard v-bind="post" />
        </AnimateOnScroll>
      </div>
      <div class="blog-preview__more">
        <AppButton to="/blog" variant="outline">Alle berichten</AppButton>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import BlogCard from '@/components/shared/BlogCard.vue'
import AppButton from '@/components/shared/AppButton.vue'
import { useBlogPosts } from '@/composables/useBlogPosts.js'

const { posts } = useBlogPosts()
const latestPosts = computed(() => posts.slice(0, 3))
</script>

<style lang="scss" scoped>
.blog-preview {
  padding: 5rem 0;

  &__inner {
    @include container;
  }

  &__title {
    text-align: center;
    margin-bottom: 2.5rem;
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;

    @include tablet {
      grid-template-columns: repeat(2, 1fr);
    }

    @include desktop {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  &__more {
    text-align: center;
    margin-top: 2rem;
  }
}
</style>
```

- [ ] **Step 5: Create ContactSnippet.vue**

```vue
<template>
  <section class="contact-snippet">
    <AnimateOnScroll>
      <div class="contact-snippet__inner">
        <h2>Neem contact op</h2>
        <p>
          Actief in Landen, Gingelom, Tienen, Glabbeek, Linter, Zoutleeuw en Hoegaarden.
          Heb je vragen of wil je een afspraak maken?
        </p>
        <div class="contact-snippet__actions">
          <AppButton to="/contact" variant="primary">Contacteer mij</AppButton>
          <AppButton :href="doctenaUrl" variant="outline">Afspraak maken</AppButton>
        </div>
      </div>
    </AnimateOnScroll>
  </section>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import AppButton from '@/components/shared/AppButton.vue'

const doctenaUrl = import.meta.env.VITE_DOCTENA_URL || '#'
</script>

<style lang="scss" scoped>
.contact-snippet {
  padding: 5rem 0;
  background: rgba($color-primary, 0.08);

  &__inner {
    @include container;
    text-align: center;
    max-width: 600px;

    h2 { margin-bottom: 1rem; }
    p { color: rgba($color-text, 0.75); margin-bottom: 2rem; }
  }

  &__actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }
}
</style>
```

- [ ] **Step 6: Update Home.vue to assemble all sections**

```vue
<template>
  <main id="main-content" class="home">
    <Hero />
    <AboutSnippet />
    <ServicesPreview />
    <BlogPreview />
    <ContactSnippet />
  </main>
</template>

<script setup>
import Hero from '@/components/home/Hero.vue'
import AboutSnippet from '@/components/home/AboutSnippet.vue'
import ServicesPreview from '@/components/home/ServicesPreview.vue'
import BlogPreview from '@/components/home/BlogPreview.vue'
import ContactSnippet from '@/components/home/ContactSnippet.vue'
</script>
```

- [ ] **Step 7: Verify homepage**

Expected: Homepage shows hero with parallax, about snippet, 4 service cards with staggered scroll animation, blog preview with the sample post, and contact snippet. All sections animate in on scroll. Responsive across breakpoints.

- [ ] **Step 8: Commit**

```bash
git add src/components/home/ src/views/Home.vue
git commit -m "feat: build homepage with hero, about, services, blog preview, and contact sections"
```

---

## Task 10: About Page (Over Nele)

**Files:**
- Modify: `src/views/About.vue`

- [ ] **Step 1: Implement About.vue**

```vue
<template>
  <main id="main-content" class="about">
    <section class="about__hero">
      <div class="about__hero-inner">
        <AnimateOnScroll>
          <h1>Over Nele</h1>
        </AnimateOnScroll>
      </div>
    </section>

    <section class="about__content">
      <div class="about__inner">
        <AnimateOnScroll>
          <div class="about__image">
            <div class="about__placeholder">Foto Nele</div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <div class="about__text">
            <h2>Mijn verhaal</h2>
            <p>
              Ik ben Nele, vroedvrouw in Landen en omgeving. Mijn passie voor het
              begeleiden van aanstaande en jonge ouders drijft me elke dag. Ik geloof
              in persoonlijke, warme zorg die aansluit bij jouw unieke situatie.
            </p>

            <h2>Opleiding &amp; ervaring</h2>
            <p>
              Naast mijn opleiding als vroedvrouw heb ik me verder gespecialiseerd in:
            </p>
            <ul>
              <li>Begeleiding bij zwangerschapsverlies</li>
              <li>EHBK (Eerste Hulp Bij Kinderen) lessen</li>
              <li>EEH (Emotionele Eerste Hulp) — een methode ontwikkeld door Thomas Harms,
                  gericht op het versterken van de band tussen ouder en baby en het
                  ondersteunen van emotionele regulatie in de eerste levensfase</li>
            </ul>

            <h2>Mijn aanpak</h2>
            <p>
              Ik neem de tijd voor elke consultatie. Geen haast, geen standaard aanpak —
              maar een luisterend oor en deskundig advies, afgestemd op jouw noden.
            </p>

            <AppButton to="/contact" variant="primary">Neem contact op</AppButton>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  </main>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import AppButton from '@/components/shared/AppButton.vue'
</script>

<style lang="scss" scoped>
.about {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);

    &-inner {
      @include container;
      text-align: center;
    }
  }

  &__content {
    padding: 4rem 0;
  }

  &__inner {
    @include container;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;

    @include tablet {
      grid-template-columns: 1fr 1.5fr;
    }
  }

  &__placeholder {
    background: rgba($color-primary, 0.15);
    border-radius: 16px;
    aspect-ratio: 3/4;
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba($color-text, 0.4);
    font-weight: $font-weight-semibold;
    position: sticky;
    top: calc($nav-height + 2rem);
  }

  &__text {
    h2 {
      margin-top: 2rem;
      margin-bottom: 0.75rem;

      &:first-child { margin-top: 0; }
    }

    p { color: rgba($color-text, 0.8); }

    ul {
      list-style: disc;
      padding-left: 1.5rem;
      margin-bottom: 1rem;

      li {
        margin-bottom: 0.5rem;
        color: rgba($color-text, 0.8);
      }
    }
  }
}
</style>
```

- [ ] **Step 2: Verify and commit**

```bash
git add src/views/About.vue
git commit -m "feat: implement About page with qualifications and EEH background"
```

---

## Task 11: Services Page (Diensten)

**Files:**
- Modify: `src/views/Services.vue`

- [ ] **Step 1: Implement Services.vue**

```vue
<template>
  <main id="main-content" class="services">
    <section class="services__hero">
      <div class="services__hero-inner">
        <AnimateOnScroll>
          <h1>Diensten</h1>
          <p class="services__subtitle">
            Persoonlijke begeleiding in elke fase van je zwangerschap en daarna.
          </p>
        </AnimateOnScroll>
      </div>
    </section>

    <section
      v-for="(service, i) in services"
      :key="service.id"
      :id="service.id"
      class="services__section"
      :class="{ 'services__section--alt': i % 2 === 1 }"
    >
      <AnimateOnScroll>
        <div class="services__section-inner">
          <div class="services__section-icon" v-html="service.icon" />
          <h2>{{ service.title }}</h2>
          <p v-for="paragraph in service.paragraphs" :key="paragraph">
            {{ paragraph }}
          </p>
          <h3 v-if="service.expectations.length">Wat kan je verwachten?</h3>
          <ul v-if="service.expectations.length">
            <li v-for="item in service.expectations" :key="item">{{ item }}</li>
          </ul>
          <AppButton :href="doctenaUrl" variant="primary">Afspraak maken</AppButton>
        </div>
      </AnimateOnScroll>
    </section>
  </main>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import AppButton from '@/components/shared/AppButton.vue'

const doctenaUrl = import.meta.env.VITE_DOCTENA_URL || '#'

const services = [
  {
    id: 'prenataal',
    icon: '🤰',
    title: 'Prenatale begeleiding',
    paragraphs: [
      'Tijdens je zwangerschap sta ik klaar om je te begeleiden en op te volgen. Samen bekijken we hoe het met jou en je baby gaat, en bereiden we ons voor op de bevalling.'
    ],
    expectations: [
      'Regelmatige consultaties bij jou thuis of op afspraak',
      'Opvolging van je gezondheid en die van je baby',
      'Ruimte voor al je vragen en zorgen',
      'Voorbereiding op de bevalling'
    ]
  },
  {
    id: 'postnataal',
    icon: '👶',
    title: 'Postnatale begeleiding',
    paragraphs: [
      'Na de bevalling kom ik bij je langs om zowel jou als je baby op te volgen. Van borstvoeding tot babyverzorging — ik help je op weg in deze nieuwe fase.'
    ],
    expectations: [
      'Huisbezoeken in de dagen en weken na de bevalling',
      'Ondersteuning bij borstvoeding',
      'Controle van jouw herstel en de gezondheid van je baby',
      'Tips en advies voor de eerste weken'
    ]
  },
  {
    id: 'zwangerschapsverlies',
    icon: '💛',
    title: 'Begeleiding bij zwangerschapsverlies',
    paragraphs: [
      'Het verlies van een zwangerschap is een ingrijpende ervaring. Ik bied een luisterend oor en professionele begeleiding in deze moeilijke periode.'
    ],
    expectations: [
      'Persoonlijke en empathische begeleiding',
      'Informatie en ondersteuning op jouw tempo',
      'Doorverwijzing naar gespecialiseerde hulp indien gewenst'
    ]
  },
  {
    id: 'ehbk',
    icon: '🩹',
    title: 'EHBK lessen',
    paragraphs: [
      'Eerste Hulp Bij Kinderen — in deze praktische lessen leer je hoe je moet reageren bij noodsituaties met baby\'s en jonge kinderen. Essentiële kennis voor elke ouder en verzorger.'
    ],
    expectations: [
      'Praktische oefeningen en scenario\'s',
      'Hoe reageren bij verslikking, koorts, vallen',
      'Basisreanimatie bij baby\'s en kinderen',
      'Geschikt voor ouders, grootouders en verzorgers'
    ]
  }
]
</script>

<style lang="scss" scoped>
.services {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);
    text-align: center;

    &-inner { @include container; }
  }

  &__subtitle {
    color: rgba($color-text, 0.7);
    font-size: 1.1rem;
    margin-top: 1rem;
  }

  &__section {
    padding: 4rem 0;

    &--alt {
      background: rgba($color-secondary, 0.06);
    }

    &-inner {
      @include container;
      max-width: 720px;
    }

    &-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    h2 { margin-bottom: 1rem; }
    h3 {
      margin-top: 1.5rem;
      margin-bottom: 0.75rem;
      font-size: 1.1rem;
    }

    p { color: rgba($color-text, 0.8); }

    ul {
      list-style: disc;
      padding-left: 1.5rem;
      margin-bottom: 1.5rem;

      li {
        margin-bottom: 0.5rem;
        color: rgba($color-text, 0.8);
      }
    }
  }
}
</style>
```

- [ ] **Step 2: Verify and commit**

```bash
git add src/views/Services.vue
git commit -m "feat: implement Services page with detailed service descriptions"
```

---

## Task 12: Blog List & Blog Post Pages

**Files:**
- Modify: `src/views/Blog.vue`, `src/views/BlogPost.vue`

- [ ] **Step 1: Implement Blog.vue**

```vue
<template>
  <main id="main-content" class="blog">
    <section class="blog__hero">
      <div class="blog__hero-inner">
        <AnimateOnScroll>
          <h1>Blog</h1>
          <p class="blog__subtitle">Tips en artikels over zwangerschap, bevalling en ouderschap.</p>
        </AnimateOnScroll>
      </div>
    </section>

    <section class="blog__list">
      <div class="blog__inner">
        <div v-if="posts.length" class="blog__grid">
          <AnimateOnScroll
            v-for="(post, i) in posts"
            :key="post.slug"
            :delay="i * 100"
          >
            <BlogCard v-bind="post" />
          </AnimateOnScroll>
        </div>
        <p v-else class="blog__empty">Nog geen berichten.</p>
      </div>
    </section>
  </main>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import BlogCard from '@/components/shared/BlogCard.vue'
import { useBlogPosts } from '@/composables/useBlogPosts.js'

const { posts } = useBlogPosts()
</script>

<style lang="scss" scoped>
.blog {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);
    text-align: center;

    &-inner { @include container; }
  }

  &__subtitle {
    color: rgba($color-text, 0.7);
    font-size: 1.1rem;
    margin-top: 1rem;
  }

  &__list { padding: 4rem 0; }
  &__inner { @include container; }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;

    @include tablet { grid-template-columns: repeat(2, 1fr); }
    @include desktop { grid-template-columns: repeat(3, 1fr); }
  }

  &__empty {
    text-align: center;
    color: rgba($color-text, 0.5);
  }
}
</style>
```

- [ ] **Step 2: Implement BlogPost.vue**

```vue
<template>
  <main id="main-content" class="blog-post" v-if="post">
    <article class="blog-post__article">
      <div class="blog-post__inner">
        <AnimateOnScroll>
          <header class="blog-post__header">
            <router-link to="/blog" class="blog-post__back">&larr; Terug naar blog</router-link>
            <h1>{{ post.title }}</h1>
            <time :datetime="post.date" class="blog-post__date">{{ formattedDate }}</time>
          </header>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <div class="blog-post__content" v-html="renderedContent" />
        </AnimateOnScroll>
      </div>
    </article>
  </main>
  <main id="main-content" v-else class="blog-post blog-post--not-found">
    <div class="blog-post__inner">
      <h1>Bericht niet gevonden</h1>
      <router-link to="/blog">Terug naar blog</router-link>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import { useBlogPost } from '@/composables/useBlogPosts.js'
import { renderMarkdown } from '@/composables/useMarkdown.js'

const route = useRoute()
const post = computed(() => useBlogPost(route.params.slug))

const renderedContent = computed(() => {
  if (!post.value) return ''
  return renderMarkdown(post.value.content)
})

const formattedDate = computed(() => {
  if (!post.value?.date) return ''
  return new Date(post.value.date).toLocaleDateString('nl-BE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})
</script>

<style lang="scss" scoped>
.blog-post {
  &__inner {
    @include container;
    max-width: 720px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  &__back {
    display: inline-block;
    margin-bottom: 1.5rem;
    color: $color-accent;
    font-weight: $font-weight-semibold;
    transition: color $transition-hover;

    &:hover { color: darken($color-accent, 10%); }
  }

  &__header {
    margin-bottom: 2rem;

    h1 { margin-bottom: 0.5rem; }
  }

  &__date {
    color: rgba($color-text, 0.5);
    font-size: 0.9rem;
  }

  &__content {
    line-height: 1.8;

    :deep(h2) {
      margin-top: 2rem;
      margin-bottom: 0.75rem;
    }

    :deep(p) { margin-bottom: 1rem; }

    :deep(ul), :deep(ol) {
      padding-left: 1.5rem;
      margin-bottom: 1rem;
      list-style: disc;
    }

    :deep(a) {
      color: $color-accent;
      font-weight: $font-weight-semibold;

      &:hover { text-decoration: underline; }
    }
  }

  &--not-found {
    text-align: center;
    padding: 4rem 0;
  }
}
</style>
```

- [ ] **Step 3: Verify blog pages**

Expected: `/blog` shows the sample "Welkom" post card. Clicking it navigates to `/blog/welkom` and renders the full Markdown content. Back link returns to blog list.

- [ ] **Step 4: Commit**

```bash
git add src/views/Blog.vue src/views/BlogPost.vue
git commit -m "feat: implement Blog list and BlogPost pages with Markdown rendering"
```

---

## Task 13: FAQ Page

**Files:**
- Modify: `src/views/FAQ.vue`

- [ ] **Step 1: Implement FAQ.vue**

```vue
<template>
  <main id="main-content" class="faq">
    <section class="faq__hero">
      <div class="faq__hero-inner">
        <AnimateOnScroll>
          <h1>Veelgestelde vragen</h1>
        </AnimateOnScroll>
      </div>
    </section>

    <section class="faq__content">
      <div class="faq__inner">
        <AnimateOnScroll>
          <Accordion :items="items" />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <div class="faq__cta">
            <p>Staat je vraag er niet bij?</p>
            <AppButton to="/contact" variant="primary">Stel je vraag</AppButton>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  </main>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import Accordion from '@/components/shared/Accordion.vue'
import AppButton from '@/components/shared/AppButton.vue'
import { useFaq } from '@/composables/useFaq.js'

const { items } = useFaq()
</script>

<style lang="scss" scoped>
.faq {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);
    text-align: center;

    &-inner { @include container; }
  }

  &__content { padding: 4rem 0; }

  &__inner {
    @include container;
    max-width: 720px;
  }

  &__cta {
    text-align: center;
    margin-top: 3rem;
    padding-top: 2rem;
    border-top: 1px solid rgba($color-primary, 0.15);

    p {
      margin-bottom: 1rem;
      color: rgba($color-text, 0.7);
    }
  }
}
</style>
```

- [ ] **Step 2: Verify and commit**

Expected: `/faq` shows 5 FAQ items as an accordion. Clicking a question reveals the answer with a slide animation. Plus icon rotates to X.

```bash
git add src/views/FAQ.vue
git commit -m "feat: implement FAQ page with accordion"
```

---

## Task 14: Contact Page

**Files:**
- Modify: `src/views/Contact.vue`

- [ ] **Step 1: Implement Contact.vue**

```vue
<template>
  <main id="main-content" class="contact">
    <section class="contact__hero">
      <div class="contact__hero-inner">
        <AnimateOnScroll>
          <h1>Contact</h1>
          <p class="contact__subtitle">Heb je vragen of wil je een afspraak maken? Neem gerust contact op.</p>
        </AnimateOnScroll>
      </div>
    </section>

    <section class="contact__content">
      <div class="contact__inner">
        <AnimateOnScroll>
          <div class="contact__form-wrapper">
            <h2>Stuur een bericht</h2>

            <form
              v-if="!submitted"
              :action="formspreeUrl"
              method="POST"
              class="contact__form"
              @submit.prevent="handleSubmit"
            >
              <!-- Honeypot -->
              <input type="text" name="_gotcha" style="display:none" />

              <div class="contact__field">
                <label for="name">Naam *</label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  name="name"
                  required
                  placeholder="Je naam"
                />
              </div>

              <div class="contact__field">
                <label for="email">E-mail *</label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  name="email"
                  required
                  placeholder="je@email.be"
                />
              </div>

              <div class="contact__field">
                <label for="phone">Telefoon</label>
                <input
                  id="phone"
                  v-model="form.phone"
                  type="tel"
                  name="phone"
                  placeholder="Optioneel"
                />
              </div>

              <div class="contact__field">
                <label for="message">Bericht *</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  name="message"
                  required
                  minlength="10"
                  rows="5"
                  placeholder="Schrijf hier je bericht..."
                />
              </div>

              <p v-if="error" class="contact__error">{{ error }}</p>

              <AppButton type="submit" variant="primary" :disabled="submitting">
                {{ submitting ? 'Versturen...' : 'Verstuur bericht' }}
              </AppButton>
            </form>

            <div v-else class="contact__success">
              <h3>Bedankt voor je bericht!</h3>
              <p>We nemen zo snel mogelijk contact op.</p>
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <div class="contact__info">
            <h2>Afspraak maken</h2>
            <p>Wil je een afspraak boeken? Dat kan eenvoudig via Doctena.</p>
            <AppButton :href="doctenaUrl" variant="primary">Afspraak maken</AppButton>

            <h3>Werkgebied</h3>
            <p>Landen, Gingelom, Tienen, Glabbeek, Linter, Zoutleeuw en Hoegaarden.</p>

            <div class="contact__map">
              <iframe
                title="Kaart van werkgebied"
                width="100%"
                height="300"
                frameborder="0"
                scrolling="no"
                src="https://www.openstreetmap.org/export/embed.html?bbox=4.9%2C50.7%2C5.2%2C50.85&layer=mapnik&marker=50.7475%2C5.0808"
                loading="lazy"
              />
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, reactive } from 'vue'
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import AppButton from '@/components/shared/AppButton.vue'

const doctenaUrl = import.meta.env.VITE_DOCTENA_URL || '#'
const formspreeUrl = import.meta.env.VITE_FORMSPREE_URL || '#'

const form = reactive({ name: '', email: '', phone: '', message: '' })
const submitting = ref(false)
const submitted = ref(false)
const error = ref('')

async function handleSubmit() {
  error.value = ''
  submitting.value = true

  try {
    const response = await fetch(formspreeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message
      })
    })

    if (response.ok) {
      submitted.value = true
    } else {
      error.value = 'Er ging iets mis. Probeer het later opnieuw.'
    }
  } catch {
    error.value = 'Kan geen verbinding maken. Controleer je internetverbinding.'
  } finally {
    submitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.contact {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);
    text-align: center;

    &-inner { @include container; }
  }

  &__subtitle {
    color: rgba($color-text, 0.7);
    font-size: 1.1rem;
    margin-top: 1rem;
  }

  &__content { padding: 4rem 0; }

  &__inner {
    @include container;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;

    @include tablet {
      grid-template-columns: 1fr 1fr;
    }
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  &__field {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    label {
      font-weight: $font-weight-semibold;
      font-size: 0.9rem;
    }

    input, textarea {
      padding: 0.75rem 1rem;
      border: 2px solid rgba($color-primary, 0.2);
      border-radius: 8px;
      background: $color-white;
      font-size: 1rem;
      transition: border-color $transition-hover;

      &:focus {
        outline: none;
        border-color: $color-accent;
      }
    }
  }

  &__error {
    color: #c0392b;
    font-size: 0.9rem;
    font-weight: $font-weight-semibold;
  }

  &__success {
    text-align: center;
    padding: 2rem;
    background: rgba($color-secondary, 0.1);
    border-radius: 12px;

    h3 { color: $color-secondary; margin-bottom: 0.5rem; }
  }

  &__info {
    h2 { margin-bottom: 0.75rem; }
    h3 { margin-top: 2rem; margin-bottom: 0.5rem; }
    p { color: rgba($color-text, 0.75); margin-bottom: 1rem; }
  }

  &__map {
    margin-top: 1rem;
    border-radius: 12px;
    overflow: hidden;
    border: 2px solid rgba($color-primary, 0.15);

    iframe { display: block; }
  }
}
</style>
```

- [ ] **Step 2: Verify and commit**

Expected: Contact page shows form on the left, booking link + map on the right. Form validates required fields. Honeypot field hidden. Submit shows loading state.

```bash
git add src/views/Contact.vue
git commit -m "feat: implement Contact page with form, OpenStreetMap, and Doctena link"
```

---

## Task 15: Privacy Page

**Files:**
- Modify: `src/views/Privacy.vue`

- [ ] **Step 1: Implement Privacy.vue**

```vue
<template>
  <main id="main-content" class="privacy">
    <section class="privacy__hero">
      <div class="privacy__hero-inner">
        <h1>Privacybeleid</h1>
      </div>
    </section>

    <section class="privacy__content">
      <div class="privacy__inner">
        <h2>Welke gegevens verzamelen we?</h2>
        <p>
          Via het contactformulier op deze website verzamelen we de volgende gegevens:
          naam, e-mailadres, telefoonnummer (optioneel) en je bericht.
        </p>

        <h2>Waarvoor gebruiken we deze gegevens?</h2>
        <p>
          Je gegevens worden uitsluitend gebruikt om je vraag of bericht te beantwoorden.
          We delen je gegevens niet met derden, behalve met Formspree die het contactformulier
          technisch verwerkt.
        </p>

        <h2>Cookies</h2>
        <p>
          Deze website maakt geen gebruik van cookies en plaatst geen tracking-software.
        </p>

        <h2>Externe diensten</h2>
        <p>
          We gebruiken de volgende externe diensten:
        </p>
        <ul>
          <li><strong>Formspree</strong> — voor de verwerking van het contactformulier</li>
          <li><strong>OpenStreetMap</strong> — voor de kaart op de contactpagina (geen tracking)</li>
          <li><strong>Doctena Sanmax</strong> — voor het boeken van afspraken (externe website)</li>
        </ul>

        <h2>Je rechten</h2>
        <p>
          Je hebt het recht om je gegevens in te zien, te corrigeren of te laten verwijderen.
          Neem hiervoor contact op via het contactformulier of per e-mail.
        </p>

        <h2>Contact</h2>
        <p>
          Heb je vragen over dit privacybeleid? <router-link to="/contact">Neem contact op.</router-link>
        </p>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.privacy {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);
    text-align: center;

    &-inner { @include container; }
  }

  &__content { padding: 4rem 0; }

  &__inner {
    @include container;
    max-width: 720px;

    h2 {
      margin-top: 2rem;
      margin-bottom: 0.75rem;

      &:first-child { margin-top: 0; }
    }

    p { color: rgba($color-text, 0.8); }

    ul {
      list-style: disc;
      padding-left: 1.5rem;
      margin-bottom: 1rem;

      li {
        margin-bottom: 0.5rem;
        color: rgba($color-text, 0.8);
      }
    }

    a {
      color: $color-accent;
      font-weight: $font-weight-semibold;
      &:hover { text-decoration: underline; }
    }
  }
}
</style>
```

- [ ] **Step 2: Verify and commit**

```bash
git add src/views/Privacy.vue
git commit -m "feat: implement Privacy policy page"
```

---

## Task 16: Final Polish & Build Verification

**Files:**
- Possibly tweak any component

- [ ] **Step 1: Full manual walkthrough**

Run `npx vite` and verify every page:
- Home: hero parallax, about snippet, service cards, blog preview, contact snippet
- Over Nele: photo placeholder, story, qualifications
- Diensten: all 4 services with expectations
- Blog: post list, click through to full post
- FAQ: accordion open/close with animation
- Contact: form validation, map, Doctena link
- Privacy: content renders correctly
- 404: navigate to `/nonexistent`
- Mobile: hamburger menu, responsive layouts
- Animations: scroll reveals, page transitions, hover effects
- Accessibility: tab through nav, accordion keyboard, skip-to-content link

- [ ] **Step 2: Test the static build**

```bash
npm run build
```

This runs `vite-ssg build` as configured in package.json. Verify `dist/` contains HTML files for all routes including `/blog/welkom`. If vite-ssg has issues, fall back to a standard `npx vite build`.

- [ ] **Step 3: Serve the built files**

```bash
npx serve dist
```

Navigate through all pages to confirm the static build works correctly.

- [ ] **Step 4: Commit any fixes**

```bash
git add -A
git commit -m "chore: final polish and build verification"
```

---

## Summary

| Task | Description | Files |
|------|-------------|-------|
| 1 | Project scaffolding | package.json, vite.config.js, index.html, .gitignore, .env |
| 2 | SCSS foundation & font | _variables, _mixins, _animations, _reset, global, fonts |
| 3 | App shell, router, views stubs | main.js, App.vue, router, all view stubs |
| 4 | Shared: AppButton, AnimateOnScroll | 2 components |
| 5 | Navbar & mobile menu | Navbar.vue, MobileMenu.vue |
| 6 | Footer | Footer.vue |
| 7 | Content composables | useMarkdown, useBlogPosts, useFaq + sample content |
| 8 | Shared: ServiceCard, BlogCard, Accordion | 3 components |
| 9 | Homepage | 5 home components + Home.vue |
| 10 | About page | About.vue |
| 11 | Services page | Services.vue |
| 12 | Blog list & post pages | Blog.vue, BlogPost.vue |
| 13 | FAQ page | FAQ.vue |
| 14 | Contact page | Contact.vue |
| 15 | Privacy page | Privacy.vue |
| 16 | Final polish & build | Build verification |
