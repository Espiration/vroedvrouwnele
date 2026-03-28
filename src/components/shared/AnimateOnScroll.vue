<template>
  <div ref="el" :class="{ 'aos-hidden': !visible }">
    <slot />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  animation: { type: String, default: 'animate-fade-in-up' },
  threshold: { type: Number, default: 0.15 },
  delay: { type: Number, default: 0 }
})

const el = ref(null)
const visible = ref(import.meta.env.SSR)
let observer = null

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          visible.value = true
          el.value?.classList.add(props.animation)
        }, props.delay)
        observer.unobserve(entry.target)
      }
    },
    { threshold: props.threshold }
  )
  if (el.value) observer.observe(el.value)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<style lang="scss" scoped>
.aos-hidden {
  opacity: 0;
}
</style>
