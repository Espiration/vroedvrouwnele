<template>
  <article class="blog-card">
    <div class="blog-card__body">
      <time class="blog-card__date" :datetime="date">{{ formattedDate }}</time>
      <h3 class="blog-card__title">
        <router-link :to="`/blog/${slug}`">{{ title }}</router-link>
      </h3>
      <p class="blog-card__excerpt">{{ excerpt }}</p>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  slug: String,
  title: String,
  date: String,
  excerpt: String
})

const formattedDate = computed(() => {
  if (!props.date) return ''
  return new Date(props.date).toLocaleDateString('nl-BE', {
    year: 'numeric', month: 'long', day: 'numeric'
  })
})
</script>

<style lang="scss" scoped>
.blog-card {
  background: $color-white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition: transform $transition-hover, box-shadow $transition-hover;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }

  &__body { padding: 1.5rem; }

  &__date {
    font-size: 0.8rem;
    color: rgba($color-text, 0.5);
    font-weight: $font-weight-semibold;
  }

  &__title {
    font-size: 1.125rem;
    margin: 0.5rem 0;
    a {
      transition: color $transition-hover;
      &:hover { color: $color-accent; }
    }
  }

  &__excerpt {
    font-size: 0.9rem;
    color: rgba($color-text, 0.7);
    line-height: 1.5;
  }
}
</style>
