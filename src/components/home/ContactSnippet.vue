<template>
  <section class="contact-snippet">
    <AnimateOnScroll>
      <div class="contact-snippet__inner">
        <h2>Neem contact op</h2>
        <p>Actief in Landen, Gingelom, Tienen, Glabbeek, Linter, Zoutleeuw en Hoegaarden. Heb je vragen of wil je een afspraak maken?</p>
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

  &__actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
}
</style>
