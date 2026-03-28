# Vrouwvrouw Nele — Midwife Website Design Spec

## Overview

A warm, welcoming website for Nele, a midwife ("vroedvrouw") based in Landen, Belgium. The site serves as both a marketing tool to attract new clients and an informational hub about her services. Appointments are handled externally via Doctena Sanmax.

**Target audience:** Dutch-speaking (Flemish) families in Landen and surrounding areas (Gingelom, Tienen, Glabbeek, Linter, Zoutleeuw, Hoegaarden).

**Language:** Dutch only.

**Note on branding:** "Vrouwvrouw" is the intentional brand name — a playful take on "vroedvrouw" (the Dutch word for midwife).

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

- **Font family:** Nunito — round, soft, playful yet professional
- **Headings:** Nunito Bold / ExtraBold
- **Body:** Nunito Regular / SemiBold
- **Single font throughout for consistency**
- **Loading:** Self-hosted (no Google Fonts request) with `font-display: swap` to avoid layout shift and GDPR concerns

### Color Accessibility Note

Primary dusty rose (`#C4918E`) must not be used as text on the background (`#FAF7F4`) — contrast ratio is too low for WCAG AA. Use it for decorative elements, borders, and backgrounds only. All text uses soft charcoal (`#3D3535`) on the background, which passes WCAG AA.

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
  - Closes on link click, outside click, and Escape key
  - Body scroll locked when open
  - Focus trapped within menu for accessibility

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
- Individual post pages at `/blog/:slug` (slug derived from filename, e.g., `mijn-eerste-post.md` → `/blog/mijn-eerste-post`)
- Chronological order, no categories/tags initially
- No pagination initially (load all posts)
- Clean reading layout

#### 5. Veelgestelde vragen (`/faq`)

- Accordion-style: question as toggle, answer expands with slide animation
- Content sourced from a Markdown file
- Parsed into question/answer pairs

#### 6. Contact (`/contact`)

- Contact form: name, email, phone (optional), message
- Service area listed: Landen, Gingelom, Tienen, Glabbeek, Linter, Zoutleeuw, Hoegaarden
- Prominent "Afspraak maken" button → Doctena Sanmax
- Embedded OpenStreetMap showing service area (free, no API key, GDPR-friendly)

#### 7. Privacybeleid (`/privacy`)

- Simple privacy policy page
- Describes what data is collected via the contact form
- How data is handled (Formspree processing)
- No cookies statement
- Link in footer

#### 8. 404 Page

- Friendly Dutch message ("Oeps! Deze pagina bestaat niet.")
- Link back to homepage
- Served as `404.html` by static host

### Footer

- Contact info (email, phone)
- Quick links to pages
- Service area mention
- Privacybeleid link
- Copyright

## Animations

All animations should feel natural and fluid — modern but not distracting.

- **Scroll-triggered:** Fade-in / slide-up for sections as they enter the viewport (Intersection Observer)
- **Hover:** Subtle transitions on cards, buttons, and links
- **Page transitions:** Smooth transitions between routes via Vue Router `<Transition>`
- **Parallax:** Gentle parallax effect on the hero section
- **Accordion:** Smooth slide animation on FAQ expand/collapse

Implemented via a reusable `AnimateOnScroll` wrapper component.

### Animation Design Tokens

- **Hover transitions:** 200ms ease
- **Scroll reveal:** 600ms `cubic-bezier(0.4, 0, 0.2, 1)`
- **Page transitions:** 300ms ease-in-out
- **Accordion expand/collapse:** 300ms ease
- **Parallax:** CSS transform, subtle (max 30px offset)

## Accessibility

- Target: **WCAG 2.1 AA**
- Keyboard navigation for all interactive elements (accordion, mobile menu, buttons)
- ARIA attributes on accordion (`aria-expanded`, `aria-controls`), mobile menu (`aria-hidden`, `role="dialog"`)
- Skip-to-content link
- Focus management during page transitions (focus moved to main content area)
- All text meets minimum contrast ratio of 4.5:1
- All images have descriptive `alt` attributes; decorative images use empty `alt=""`

## Technical Architecture

### Stack

- **Vue 3** — Composition API
- **Vite** — build tool and dev server
- **Vue Router** — client-side routing
- **SCSS** — styling with variables, mixins, and modular structure
- **markdown-it** — Markdown parsing for blog posts and FAQ content
- **Nunito** — self-hosted font files
- **Formspree** — contact form handling (simple form action, no JS SDK needed, host-agnostic)

### Project Structure

```
src/
  assets/
    fonts/                    # Self-hosted Nunito font files
    images/                   # Site images (photos, icons)
      blog/                   # Blog post images
    scss/
      _variables.scss         # colors, fonts, breakpoints
      _mixins.scss            # reusable SCSS mixins
      _animations.scss        # scroll/transition animations
      global.scss             # base styles, resets
  components/
    layout/                   # Navbar, Footer, MobileMenu
    home/                     # Hero, ServicesPreview, BlogPreview, ContactSnippet
    shared/                   # Button, Card, Accordion, AnimateOnScroll
  views/
    Home.vue
    About.vue
    Services.vue
    Blog.vue
    BlogPost.vue
    FAQ.vue
    Contact.vue
    Privacy.vue
    NotFound.vue
  content/
    blog/                     # Markdown blog posts
    faq.md                    # FAQ content
  router/
    index.js
  App.vue
  main.js
```

### Content Authoring

**Blog post format:** Markdown files in `src/content/blog/` with YAML frontmatter:

```markdown
---
title: "Wat te verwachten bij je eerste prenatale afspraak"
date: 2026-03-15
excerpt: "Een korte samenvatting van het artikel..."
image: prenatal-visit.jpg
---

Article body in Markdown...
```

- Slug derived from filename (e.g., `eerste-afspraak.md` → `/blog/eerste-afspraak`)
- Posts sorted by `date` descending
- `image` field is optional; resolves to `src/assets/images/blog/`

**FAQ format:** Single Markdown file (`src/content/faq.md`). Each `##` heading is a question, the body below it is the answer:

```markdown
## Wanneer neem ik best contact op met een vroedvrouw?

Het is aangeraden om ...

## Wat gebeurt er tijdens een prenatale consultatie?

Tijdens een consultatie ...
```

**Content loading:** All Markdown content is imported at build time via Vite's `import.meta.glob`. Blog posts and FAQ are parsed with `markdown-it` and included in the static output.

### Contact Form

- **Service:** Formspree (form action POST, no JS SDK)
- **Fields:** Name (required), email (required, validated format), phone (optional), message (required, min 10 chars)
- **Spam protection:** Honeypot field (hidden input that bots fill, humans don't)
- **States:**
  - Default: form visible
  - Submitting: button shows loading spinner, form disabled
  - Success: form replaced with "Bedankt voor je bericht! We nemen zo snel mogelijk contact op."
  - Error: inline error message, form remains editable
- **Delivery:** To Nele's email (configured in Formspree dashboard)
- **Doctena Sanmax URL:** Configured via `VITE_DOCTENA_URL` environment variable (placeholder until actual URL is provided)

### Build and Deployment

- **Static generation:** `vite-ssg` prerenderers all pages to static HTML
- **Dynamic routes:** Blog post routes discovered at build time by enumerating `src/content/blog/*.md` files via `includedRoutes` config
- **404 page:** Custom `NotFound.vue` component with a friendly Dutch message and link back to home. Static hosts configured to serve `404.html` for unknown routes.
- **Output:** `dist/` directory with static HTML, CSS, JS, and assets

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

- **Doctena Sanmax:** External link for appointment booking (URL via `VITE_DOCTENA_URL` env var)
- **Formspree:** Contact form submission handling
- **OpenStreetMap:** Embedded map on contact page

## Content Status

- Some photos and text available from Nele
- Remaining content (copy, additional photos) to be created
- Blog posts and FAQ content to be written
- Logo to be designed

## GDPR & Privacy

- **No third-party requests:** Font is self-hosted, no Google Fonts/Analytics
- **OpenStreetMap embed:** GDPR-friendly, no tracking
- **Formspree:** Data processing noted in privacy policy
- **Privacy policy page:** Added as a footer link (simple page describing what data is collected via the contact form and how it's handled)
- **Cookie banner:** Not needed initially (no cookies set), but infrastructure ready if analytics are added later

## Out of Scope (for now)

- Testimonials / reviews
- Social media integration
- CMS / admin dashboard
- Multi-language support
- Analytics
- EEH as a standalone service (mentioned in About page only)
