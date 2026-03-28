<template>
  <Teleport to="body">
    <Transition name="overlay">
      <div v-if="open" class="overlay" @click="$emit('close')" aria-hidden="true" />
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
          <button class="mobile-menu__close" @click="$emit('close')" aria-label="Menu sluiten">&times;</button>
        </div>
        <ul class="mobile-menu__links">
          <li v-for="link in links" :key="link.to">
            <router-link :to="link.to" @click="$emit('close')">{{ link.label }}</router-link>
          </li>
        </ul>
        <AppButton :href="doctenaUrl" variant="primary" class="mobile-menu__cta">Afspraak maken</AppButton>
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

function handleKeydown(e) {
  if (e.key !== 'Tab' || !menuRef.value) return
  const focusable = menuRef.value.querySelectorAll('a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])')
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

  &__logo { font-weight: $font-weight-extrabold; font-size: 1.125rem; }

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
      &:hover, &.router-link-active { color: $color-accent; }
    }
  }

  &__cta { margin-top: auto; width: 100%; text-align: center; }
}

.overlay-enter-active, .overlay-leave-active { transition: opacity 300ms ease; }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }
.menu-enter-active, .menu-leave-active { transition: transform 300ms ease; }
.menu-enter-from, .menu-leave-to { transform: translateX(100%); }
</style>
