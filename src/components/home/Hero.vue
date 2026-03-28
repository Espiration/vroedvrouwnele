<template>
  <section class="hero">
    <div class="hero__background" ref="bgRef" />
    <div class="hero__content">
      <h1 class="hero__title">Jouw vertrouwde vroedvrouw in Landen en omgeving</h1>
      <p class="hero__subtitle">
        Persoonlijke begeleiding voor, tijdens en na je zwangerschap.
        Met aandacht, warmte en ervaring.
      </p>
      <AppButton :href="doctenaUrl" variant="primary" class="hero__cta">Afspraak maken</AppButton>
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

onMounted(() => { window.addEventListener('scroll', handleScroll, { passive: true }) })
onUnmounted(() => { window.removeEventListener('scroll', handleScroll) })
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
    background: linear-gradient(135deg, rgba($color-primary, 0.15) 0%, rgba($color-secondary, 0.1) 50%, rgba($color-accent, 0.1) 100%);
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
    @include tablet { font-size: 2.75rem; }
    @include desktop { font-size: 3.25rem; }
  }

  &__subtitle {
    font-size: 1.1rem;
    color: rgba($color-text, 0.75);
    margin-bottom: 2rem;
    line-height: 1.6;
    @include tablet { font-size: 1.25rem; }
  }
}
</style>
