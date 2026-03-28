<template>
  <div class="accordion">
    <div v-for="(item, index) in items" :key="index" class="accordion__item">
      <button
        class="accordion__trigger"
        :aria-expanded="openIndex === index"
        :aria-controls="`accordion-panel-${index}`"
        @click="toggle(index)"
      >
        <span>{{ item.question }}</span>
        <span class="accordion__icon" :class="{ 'accordion__icon--open': openIndex === index }">+</span>
      </button>
      <div
        :id="`accordion-panel-${index}`"
        role="region"
        class="accordion__panel"
        :class="{ 'accordion__panel--open': openIndex === index }"
      >
        <div class="accordion__content" v-html="item.answer" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  items: { type: Array, required: true }
})

const openIndex = ref(null)
function toggle(index) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<style lang="scss" scoped>
.accordion {
  &__item { border-bottom: 1px solid rgba($color-primary, 0.15); }

  &__trigger {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 0;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.1rem;
    font-weight: $font-weight-bold;
    color: $color-text;
    text-align: left;
    gap: 1rem;
    transition: color $transition-hover;
    &:hover { color: $color-accent; }
  }

  &__icon {
    font-size: 1.5rem;
    transition: transform $transition-accordion;
    flex-shrink: 0;
    &--open { transform: rotate(45deg); }
  }

  &__panel {
    max-height: 0;
    overflow: hidden;
    transition: max-height $transition-accordion;
    &--open { max-height: 2000px; }
  }

  &__content {
    padding: 0 0 1.25rem;
    color: rgba($color-text, 0.8);
    line-height: 1.7;
    :deep(p) { margin-bottom: 0.75rem; }
    :deep(ul) { padding-left: 1.5rem; list-style: disc; }
  }
}
</style>
