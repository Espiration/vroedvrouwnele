<template>
  <div class="service-card">
    <div class="service-card__icon" v-html="icon" />
    <h3 class="service-card__title">{{ title }}</h3>
    <p class="service-card__description">{{ description }}</p>
    <router-link :to="to" class="service-card__link">Meer info &rarr;</router-link>
  </div>
</template>

<script setup>
defineProps({
  icon: String,
  title: String,
  description: String,
  to: { type: String, default: '/diensten' }
})
</script>

<style lang="scss" scoped>
.service-card {
  background: $color-white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition: transform $transition-hover, box-shadow $transition-hover;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }

  &__icon { font-size: 2rem; margin-bottom: 1rem; }
  &__title { font-size: 1.25rem; margin-bottom: 0.75rem; }

  &__description {
    color: rgba($color-text, 0.7);
    font-size: 0.95rem;
    margin-bottom: 1rem;
  }

  &__link {
    color: $color-accent;
    font-weight: $font-weight-bold;
    font-size: 0.9rem;
    transition: color $transition-hover;
    &:hover { color: darken($color-accent, 10%); }
  }
}
</style>
