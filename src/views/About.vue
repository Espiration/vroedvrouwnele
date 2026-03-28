<template>
  <main id="main-content" class="about">
    <section class="about__hero">
      <div class="about__hero-inner">
        <AnimateOnScroll><h1>Over Nele</h1></AnimateOnScroll>
      </div>
    </section>
    <section class="about__content">
      <div class="about__inner">
        <AnimateOnScroll>
          <div class="about__image">
            <div class="about__placeholder">Foto Nele</div>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll>
          <div class="about__text">
            <h2>Mijn verhaal</h2>
            <p>Ik ben Nele, vroedvrouw in Landen en omgeving. Mijn passie voor het begeleiden van aanstaande en jonge ouders drijft me elke dag. Ik geloof in persoonlijke, warme zorg die aansluit bij jouw unieke situatie.</p>
            <h2>Opleiding &amp; ervaring</h2>
            <p>Naast mijn opleiding als vroedvrouw heb ik me verder gespecialiseerd in:</p>
            <ul>
              <li>Begeleiding bij zwangerschapsverlies</li>
              <li>EHBK (Eerste Hulp Bij Kinderen) lessen</li>
              <li>EEH (Emotionele Eerste Hulp) — een methode ontwikkeld door Thomas Harms, gericht op het versterken van de band tussen ouder en baby en het ondersteunen van emotionele regulatie in de eerste levensfase</li>
            </ul>
            <h2>Mijn aanpak</h2>
            <p>Ik neem de tijd voor elke consultatie. Geen haast, geen standaard aanpak — maar een luisterend oor en deskundig advies, afgestemd op jouw noden.</p>
            <AppButton to="/contact" variant="primary">Neem contact op</AppButton>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  </main>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import AppButton from '@/components/shared/AppButton.vue'
</script>

<style lang="scss" scoped>
.about {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);
    &-inner { @include container; text-align: center; }
  }
  &__content { padding: 4rem 0; }
  &__inner {
    @include container;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    @include tablet { grid-template-columns: 1fr 1.5fr; }
  }
  &__placeholder {
    background: rgba($color-primary, 0.15);
    border-radius: 16px;
    aspect-ratio: 3/4;
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba($color-text, 0.4);
    font-weight: $font-weight-semibold;
    position: sticky;
    top: calc($nav-height + 2rem);
  }
  &__text {
    h2 { margin-top: 2rem; margin-bottom: 0.75rem; &:first-child { margin-top: 0; } }
    p { color: rgba($color-text, 0.8); }
    ul {
      list-style: disc;
      padding-left: 1.5rem;
      margin-bottom: 1rem;
      li { margin-bottom: 0.5rem; color: rgba($color-text, 0.8); }
    }
  }
}
</style>
