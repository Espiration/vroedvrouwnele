<template>
  <section class="about-snippet">
    <AnimateOnScroll>
      <div class="about-snippet__inner">
        <div class="about-snippet__image">
          <div class="about-snippet__placeholder">Foto Nele</div>
        </div>
        <div class="about-snippet__text">
          <h2>Over Nele</h2>
          <p>Ik ben Nele, vroedvrouw met passie voor persoonlijke zorg. Ik geloof dat elke zwangerschap uniek is en verdient begeleid te worden met aandacht, warmte en respect.</p>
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
    @include tablet { grid-template-columns: 1fr 1.5fr; gap: 3rem; }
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
