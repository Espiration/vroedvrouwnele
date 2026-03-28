<template>
  <header class="navbar">
    <nav class="navbar__inner">
      <router-link to="/" class="navbar__logo">Vroedvrouw Nele</router-link>
    </nav>
  </header>
</template>

<style lang="scss" scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: $color-background;
  border-bottom: 1px solid rgba($color-primary, 0.2);

  &__inner {
    @include container;
    display: flex;
    align-items: center;
    height: $nav-height;
  }

  &__logo {
    font-weight: $font-weight-extrabold;
    font-size: 1.25rem;
    color: $color-text;
  }
}
</style>
