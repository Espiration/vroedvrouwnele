// src/router/index.js
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: null, description: 'Vroedvrouw Nele — Jouw vertrouwde vroedvrouw in Landen en omgeving. Prenatale en postnatale begeleiding, EHBK lessen en meer.' }
  },
  {
    path: '/over',
    name: 'Over Nele',
    component: () => import('@/views/About.vue'),
    meta: { title: 'Over Nele', description: 'Leer Nele kennen — haar achtergrond, ervaring en aanpak als vroedvrouw.' }
  },
  {
    path: '/diensten',
    name: 'Diensten',
    component: () => import('@/views/Services.vue'),
    meta: { title: 'Diensten', description: 'Prenatale begeleiding, postnatale begeleiding, zwangerschapsverlies en EHBK lessen.' }
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('@/views/Blog.vue'),
    meta: { title: 'Blog', description: 'Tips en artikels over zwangerschap, bevalling en ouderschap.' }
  },
  {
    path: '/blog/:slug',
    name: 'BlogPost',
    component: () => import('@/views/BlogPost.vue'),
    meta: { title: 'Blog', description: '' }
  },
  {
    path: '/faq',
    name: 'FAQ',
    component: () => import('@/views/FAQ.vue'),
    meta: { title: 'Veelgestelde vragen', description: 'Antwoorden op veelgestelde vragen over vroedvrouwzorg.' }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/Contact.vue'),
    meta: { title: 'Contact', description: 'Neem contact op met Vroedvrouw Nele in Landen en omgeving.' }
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: () => import('@/views/Privacy.vue'),
    meta: { title: 'Privacybeleid', description: 'Privacybeleid van Vroedvrouw Nele.' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: 'Pagina niet gevonden', description: '' }
  }
]

export { routes }
