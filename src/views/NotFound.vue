<template>
  <main id="main-content" class="not-found">
    <div class="not-found__content">
      <h1>Oeps!</h1>
      <p>Deze pagina bestaat niet.</p>
      <router-link to="/" class="not-found__link">Terug naar home</router-link>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;

  &__content {
    max-width: 480px;
  }

  &__link {
    display: inline-block;
    margin-top: 1.5rem;
    padding: 0.75rem 2rem;
    background: $color-accent;
    color: $color-white;
    border-radius: 8px;
    font-weight: $font-weight-bold;
    transition: opacity $transition-hover;

    &:hover {
      opacity: 0.9;
    }
  }
}
</style>
