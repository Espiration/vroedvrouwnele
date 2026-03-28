<template>
  <footer class="footer">
    <div class="footer__inner">
      <p>&copy; {{ new Date().getFullYear() }} Vroedvrouw Nele</p>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  background: darken($color-background, 3%);
  padding: 2rem 0;
  margin-top: 4rem;

  &__inner {
    @include container;
    text-align: center;
    color: $color-text;
    font-size: 0.875rem;
  }
}
</style>
