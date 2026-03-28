<template>
  <main id="main-content" class="blog-post" v-if="post">
    <article class="blog-post__article">
      <div class="blog-post__inner">
        <AnimateOnScroll>
          <header class="blog-post__header">
            <router-link to="/blog" class="blog-post__back">&larr; Terug naar blog</router-link>
            <h1>{{ post.title }}</h1>
            <time :datetime="post.date" class="blog-post__date">{{ formattedDate }}</time>
          </header>
        </AnimateOnScroll>
        <AnimateOnScroll>
          <div class="blog-post__content" v-html="renderedContent" />
        </AnimateOnScroll>
      </div>
    </article>
  </main>
  <main id="main-content" v-else class="blog-post blog-post--not-found">
    <div class="blog-post__inner">
      <h1>Bericht niet gevonden</h1>
      <router-link to="/blog">Terug naar blog</router-link>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import { useBlogPost } from '@/composables/useBlogPosts.js'
import { renderMarkdown } from '@/composables/useMarkdown.js'

const route = useRoute()
const post = computed(() => useBlogPost(route.params.slug))
const renderedContent = computed(() => post.value ? renderMarkdown(post.value.content) : '')
const formattedDate = computed(() => {
  if (!post.value?.date) return ''
  return new Date(post.value.date).toLocaleDateString('nl-BE', { year: 'numeric', month: 'long', day: 'numeric' })
})
</script>

<style lang="scss" scoped>
.blog-post {
  &__inner { @include container; max-width: 720px; padding-top: 2rem; padding-bottom: 4rem; }
  &__back {
    display: inline-block;
    margin-bottom: 1.5rem;
    color: $color-accent;
    font-weight: $font-weight-semibold;
    transition: color $transition-hover;
    &:hover { color: darken($color-accent, 10%); }
  }
  &__header { margin-bottom: 2rem; h1 { margin-bottom: 0.5rem; } }
  &__date { color: rgba($color-text, 0.5); font-size: 0.9rem; }
  &__content {
    line-height: 1.8;
    :deep(h2) { margin-top: 2rem; margin-bottom: 0.75rem; }
    :deep(p) { margin-bottom: 1rem; }
    :deep(ul), :deep(ol) { padding-left: 1.5rem; margin-bottom: 1rem; list-style: disc; }
    :deep(a) { color: $color-accent; font-weight: $font-weight-semibold; &:hover { text-decoration: underline; } }
  }
  &--not-found { text-align: center; padding: 4rem 0; }
}
</style>
