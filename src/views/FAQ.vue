<template>
  <main id="main-content" class="faq">
    <section class="faq__hero">
      <div class="faq__hero-inner">
        <AnimateOnScroll><h1>Veelgestelde vragen</h1></AnimateOnScroll>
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
  &__inner { @include container; max-width: 720px; }
  &__cta {
    text-align: center;
    margin-top: 3rem;
    padding-top: 2rem;
    border-top: 1px solid rgba($color-primary, 0.15);
    p { margin-bottom: 1rem; color: rgba($color-text, 0.7); }
  }
}
</style>
