<template>
  <section class="services-preview">
    <div class="services-preview__inner">
      <AnimateOnScroll>
        <h2 class="services-preview__title">Diensten</h2>
      </AnimateOnScroll>
      <div class="services-preview__grid">
        <AnimateOnScroll v-for="(service, i) in services" :key="service.title" :delay="i * 100">
          <ServiceCard v-bind="service" />
        </AnimateOnScroll>
      </div>
    </div>
  </section>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import ServiceCard from '@/components/shared/ServiceCard.vue'

const services = [
  { icon: '🤰', title: 'Prenatale begeleiding', description: 'Persoonlijke opvolging en begeleiding tijdens je zwangerschap.', to: '/diensten' },
  { icon: '👶', title: 'Postnatale begeleiding', description: 'Ondersteuning en zorg voor jou en je baby na de bevalling.', to: '/diensten' },
  { icon: '💛', title: 'Zwangerschapsverlies', description: 'Begeleiding en steun bij het verlies van een zwangerschap.', to: '/diensten' },
  { icon: '🩹', title: 'EHBK lessen', description: 'Eerste Hulp Bij Kinderen — leer reageren bij noodsituaties.', to: '/diensten' }
]
</script>

<style lang="scss" scoped>
.services-preview {
  padding: 5rem 0;
  background: rgba($color-secondary, 0.08);

  &__inner { @include container; }
  &__title { text-align: center; margin-bottom: 2.5rem; }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    @include tablet { grid-template-columns: repeat(2, 1fr); }
    @include desktop { grid-template-columns: repeat(4, 1fr); }
  }
}
</style>
