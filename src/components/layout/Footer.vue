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

    @include tablet { grid-template-columns: 2fr 1fr 1.5fr; }
  }

  &__logo { font-size: 1.25rem; margin-bottom: 0.5rem; }

  &__tagline { color: rgba($color-text, 0.7); font-size: 0.9rem; }

  h4 { font-size: 1rem; font-weight: $font-weight-bold; margin-bottom: 0.75rem; }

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
