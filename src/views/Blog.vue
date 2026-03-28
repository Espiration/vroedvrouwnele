<template>
  <main id="main-content" class="blog">
    <section class="blog__hero">
      <div class="blog__hero-inner">
        <AnimateOnScroll>
          <h1>Blog</h1>
          <p class="blog__subtitle">Tips en artikels over zwangerschap, bevalling en ouderschap.</p>
        </AnimateOnScroll>
      </div>
    </section>
    <section class="blog__list">
      <div class="blog__inner">
        <div v-if="posts.length" class="blog__grid">
          <AnimateOnScroll v-for="(post, i) in posts" :key="post.slug" :delay="i * 100">
            <BlogCard v-bind="post" />
          </AnimateOnScroll>
        </div>
        <p v-else class="blog__empty">Nog geen berichten.</p>
      </div>
    </section>
  </main>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import BlogCard from '@/components/shared/BlogCard.vue'
import { useBlogPosts } from '@/composables/useBlogPosts.js'
const { posts } = useBlogPosts()
</script>

<style lang="scss" scoped>
.blog {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);
    text-align: center;
    &-inner { @include container; }
  }
  &__subtitle { color: rgba($color-text, 0.7); font-size: 1.1rem; margin-top: 1rem; }
  &__list { padding: 4rem 0; }
  &__inner { @include container; }
  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    @include tablet { grid-template-columns: repeat(2, 1fr); }
    @include desktop { grid-template-columns: repeat(3, 1fr); }
  }
  &__empty { text-align: center; color: rgba($color-text, 0.5); }
}
</style>
