<template>
  <component
    :is="to ? 'router-link' : href ? 'a' : 'button'"
    :to="to"
    :href="href"
    :target="href ? '_blank' : undefined"
    :rel="href ? 'noopener noreferrer' : undefined"
    :type="!to && !href ? type : undefined"
    :disabled="disabled"
    class="btn"
    :class="[`btn--${variant}`, { 'btn--disabled': disabled }]"
  >
    <slot />
  </component>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'outline'].includes(v)
  },
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false }
})
</script>

<style lang="scss" scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 2rem;
  border: 2px solid transparent;
  border-radius: 8px;
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: 1rem;
  cursor: pointer;
  transition: all $transition-hover;
  text-decoration: none;

  &--primary {
    background: $color-accent;
    color: $color-white;
    &:hover { opacity: 0.9; transform: translateY(-1px); }
  }

  &--secondary {
    background: $color-secondary;
    color: $color-white;
    &:hover { opacity: 0.9; transform: translateY(-1px); }
  }

  &--outline {
    background: transparent;
    border-color: $color-accent;
    color: $color-accent;
    &:hover { background: $color-accent; color: $color-white; }
  }

  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }
}
</style>
