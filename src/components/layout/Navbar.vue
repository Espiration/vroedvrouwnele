<template>
  <header class="navbar">
    <nav class="navbar__inner">
      <router-link to="/" class="navbar__logo">Vroedvrouw Nele</router-link>
      <ul class="navbar__links">
        <li v-for="link in links" :key="link.to">
          <router-link :to="link.to">{{ link.label }}</router-link>
        </li>
      </ul>
      <AppButton :href="doctenaUrl" variant="primary" class="navbar__cta">Afspraak maken</AppButton>
      <button class="navbar__hamburger" @click="menuOpen = true" aria-label="Menu openen">
        <span /><span /><span />
      </button>
    </nav>
    <MobileMenu :open="menuOpen" :links="links" @close="menuOpen = false" />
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

    @include desktop { display: flex; }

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
    @include desktop { display: inline-flex; }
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

    @include desktop { display: none; }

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
