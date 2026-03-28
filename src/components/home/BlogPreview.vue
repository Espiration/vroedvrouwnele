<template>
  <section class="blog-preview" v-if="latestPosts.length">
    <div class="blog-preview__inner">
      <AnimateOnScroll>
        <h2 class="blog-preview__title">Laatste berichten</h2>
      </AnimateOnScroll>
      <div class="blog-preview__grid">
        <AnimateOnScroll v-for="(post, i) in latestPosts" :key="post.slug" :delay="i * 100">
          <BlogCard v-bind="post" />
        </AnimateOnScroll>
      </div>
      <div class="blog-preview__more">
        <AppButton to="/blog" variant="outline">Alle berichten</AppButton>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import BlogCard from '@/components/shared/BlogCard.vue'
import AppButton from '@/components/shared/AppButton.vue'
import { useBlogPosts } from '@/composables/useBlogPosts.js'

const { posts } = useBlogPosts()
const latestPosts = computed(() => posts.slice(0, 3))
</script>

<style lang="scss" scoped>
.blog-preview {
  padding: 5rem 0;

  &__inner { @include container; }
  &__title { text-align: center; margin-bottom: 2.5rem; }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    @include tablet { grid-template-columns: repeat(2, 1fr); }
    @include desktop { grid-template-columns: repeat(3, 1fr); }
  }

  &__more { text-align: center; margin-top: 2rem; }
}
</style>
