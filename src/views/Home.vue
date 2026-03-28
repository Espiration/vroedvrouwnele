<template>
  <main id="main-content" class="home">
    <Hero />
    <AboutSnippet />
    <ServicesPreview />
    <BlogPreview />
    <ContactSnippet />
  </main>
</template>

<script setup>
import Hero from '@/components/home/Hero.vue'
import AboutSnippet from '@/components/home/AboutSnippet.vue'
import ServicesPreview from '@/components/home/ServicesPreview.vue'
import BlogPreview from '@/components/home/BlogPreview.vue'
import ContactSnippet from '@/components/home/ContactSnippet.vue'
</script>
