# Vrouwvrouw Nele — Midwife Website Design Spec

## Overview

A warm, welcoming website for Nele, a midwife ("vroedvrouw") based in Landen, Belgium. The site serves as both a marketing tool to attract new clients and an informational hub about her services. Appointments are handled externally via Doctena Sanmax.

**Target audience:** Dutch-speaking (Flemish) families in Landen and surrounding areas (Gingelom, Tienen, Glabbeek, Linter, Zoutleeuw, Hoegaarden).

**Language:** Dutch only.

## Visual Identity

### Color Palette

| Role        | Color          | Hex       |
|-------------|----------------|-----------|
| Primary     | Dusty rose     | `#C4918E` |
| Secondary   | Soft sage green| `#A8BBA0` |
| Accent      | Warm terracotta| `#D4A085` |
| Background  | Warm off-white | `#FAF7F4` |
| Text        | Soft charcoal  | `#3D3535` |

### Typography

- **Font family:** Nunito (Google Fonts) — round, soft, playful yet professional
- **Headings:** Nunito Bold / ExtraBold
- **Body:** Nunito Regular / SemiBold
- **Single font throughout for consistency**

### Tone

Warm, approachable, professional but not clinical. "Trusted friend who happens to be an expert." Not a hospital, not a spa.

### Logo

Text-based logo using Nunito ExtraBold — "Vrouwvrouw Nele". Possibly with a subtle icon element (leaf, hands, or heart motif). To be refined during implementation.

## Site Structure

### Navigation

- Sticky top navbar: logo left, links right
- Links: Home, Over Nele, Diensten, Blog, FAQ, Contact
- Highlighted "Afspraak maken" button → links to Doctena Sanmax
- Mobile: hamburger menu with slide-in overlay

### Pages

#### 1. Home (`/`)

The main content hub. Sections:

- **Hero:** Full-width warm background (soft gradient or photo with overlay). Welcoming headline (e.g., "Jouw vertrouwde vroedvrouw in Landen en omgeving"). Subtext about her approach. CTA button to book via Doctena Sanmax.
- **Over mij snippet:** Photo of Nele + short intro text. Link to full About page.
- **Services overview:** Cards for each service with icon, title, short description, and "Meer info" link to Services page.
- **Blog preview:** 2–3 latest blog post cards.
- **Contact snippet:** Service area mention, CTA to contact page.

#### 2. Over Nele (`/over`)

- Her story, background, and approach to midwifery
- Qualifications and experience
- EEH (Emotionele Eerste Hulp, Thomas Harms) training mentioned here as part of her background
- Pregnancy loss course mentioned as part of her expertise/qualifications
- Professional photo(s)

#### 3. Diensten (`/diensten`)

Detailed descriptions for each service:

- **Prenatale begeleiding** — prenatal consultations and support
- **Postnatale begeleiding** — postnatal care and guidance
- **Begeleiding bij zwangerschapsverlies** — pregnancy loss support
- **EHBK lessen** — Eerste Hulp Bij Kinderen (first aid for children) lessons

Each service: description, what to expect, and a CTA to book or contact.

#### 4. Blog (`/blog`)

- List view: cards with title, date, short excerpt
- Individual post pages rendered from Markdown
- Chronological order, no categories/tags initially
- Clean reading layout

#### 5. Veelgestelde vragen (`/faq`)

- Accordion-style: question as toggle, answer expands with slide animation
- Content sourced from a Markdown file
- Parsed into question/answer pairs

#### 6. Contact (`/contact`)

- Contact form: name, email, phone (optional), message
- Service area listed: Landen, Gingelom, Tienen, Glabbeek, Linter, Zoutleeuw, Hoegaarden
- Prominent "Afspraak maken" button → Doctena Sanmax
- Optional: embedded map

### Footer

- Contact info (email, phone)
- Quick links to pages
- Service area mention
- Copyright

## Animations

All animations should feel natural and fluid — modern but not distracting.

- **Scroll-triggered:** Fade-in / slide-up for sections as they enter the viewport (Intersection Observer)
- **Hover:** Subtle transitions on cards, buttons, and links
- **Page transitions:** Smooth transitions between routes via Vue Router `<Transition>`
- **Parallax:** Gentle parallax effect on the hero section
- **Accordion:** Smooth slide animation on FAQ expand/collapse

Implemented via a reusable `AnimateOnScroll` wrapper component.

## Technical Architecture

### Stack

- **Vue 3** — Composition API
- **Vite** — build tool and dev server
- **Vue Router** — client-side routing
- **SCSS** — styling with variables, mixins, and modular structure
- **Markdown** — blog posts and FAQ content
- **Google Fonts** — Nunito
- **Formspree or EmailJS** — contact form handling (host-agnostic)

### Project Structure

```
src/
  assets/
    scss/
      _variables.scss      # colors, fonts, breakpoints
      _mixins.scss          # reusable SCSS mixins
      _animations.scss      # scroll/transition animations
      global.scss           # base styles, resets
  components/
    layout/                 # Navbar, Footer, MobileMenu
    home/                   # Hero, ServicesPreview, BlogPreview, ContactSnippet
    shared/                 # Button, Card, Accordion, AnimateOnScroll
  views/
    Home.vue
    About.vue
    Services.vue
    Blog.vue
    BlogPost.vue
    FAQ.vue
    Contact.vue
  content/
    blog/                   # Markdown blog posts
    faq.md                  # FAQ content
  router/
    index.js
  App.vue
  main.js
```

### Responsive Design

Mobile-first SCSS with breakpoints:
- Mobile: default
- Tablet: ~768px
- Desktop: ~1024px

### SEO

- Per-page meta tags (title + description) updated via router hooks
- Prerendering via `vite-ssg` for static HTML output
- Semantic HTML throughout

### Hosting

- Static build output, host-agnostic
- Deployable to any static hosting provider (choice deferred)

### External Integrations

- **Doctena Sanmax:** External link for appointment booking (no embed, just links/buttons)
- **Formspree / EmailJS:** Contact form submission handling
- **Google Fonts:** Nunito font loading

## Content Status

- Some photos and text available from Nele
- Remaining content (copy, additional photos) to be created
- Blog posts and FAQ content to be written
- Logo to be designed

## Out of Scope (for now)

- Testimonials / reviews
- Social media integration
- CMS / admin dashboard
- Multi-language support
- EEH as a standalone service (mentioned in About page only)
