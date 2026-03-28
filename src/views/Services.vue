<template>
  <main id="main-content" class="services">
    <section class="services__hero">
      <div class="services__hero-inner">
        <AnimateOnScroll>
          <h1>Diensten</h1>
          <p class="services__subtitle">Persoonlijke begeleiding in elke fase van je zwangerschap en daarna.</p>
        </AnimateOnScroll>
      </div>
    </section>
    <section v-for="(service, i) in services" :key="service.id" :id="service.id" class="services__section" :class="{ 'services__section--alt': i % 2 === 1 }">
      <AnimateOnScroll>
        <div class="services__section-inner">
          <div class="services__section-icon" v-html="service.icon" />
          <h2>{{ service.title }}</h2>
          <p v-for="paragraph in service.paragraphs" :key="paragraph">{{ paragraph }}</p>
          <h3 v-if="service.expectations.length">Wat kan je verwachten?</h3>
          <ul v-if="service.expectations.length">
            <li v-for="item in service.expectations" :key="item">{{ item }}</li>
          </ul>
          <AppButton :href="doctenaUrl" variant="primary">Afspraak maken</AppButton>
        </div>
      </AnimateOnScroll>
    </section>
  </main>
</template>

<script setup>
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import AppButton from '@/components/shared/AppButton.vue'

const doctenaUrl = import.meta.env.VITE_DOCTENA_URL || '#'

const services = [
  {
    id: 'prenataal', icon: '🤰', title: 'Prenatale begeleiding',
    paragraphs: ['Tijdens je zwangerschap sta ik klaar om je te begeleiden en op te volgen. Samen bekijken we hoe het met jou en je baby gaat, en bereiden we ons voor op de bevalling.'],
    expectations: ['Regelmatige consultaties bij jou thuis of op afspraak', 'Opvolging van je gezondheid en die van je baby', 'Ruimte voor al je vragen en zorgen', 'Voorbereiding op de bevalling']
  },
  {
    id: 'postnataal', icon: '👶', title: 'Postnatale begeleiding',
    paragraphs: ['Na de bevalling kom ik bij je langs om zowel jou als je baby op te volgen. Van borstvoeding tot babyverzorging — ik help je op weg in deze nieuwe fase.'],
    expectations: ['Huisbezoeken in de dagen en weken na de bevalling', 'Ondersteuning bij borstvoeding', 'Controle van jouw herstel en de gezondheid van je baby', 'Tips en advies voor de eerste weken']
  },
  {
    id: 'zwangerschapsverlies', icon: '💛', title: 'Begeleiding bij zwangerschapsverlies',
    paragraphs: ['Het verlies van een zwangerschap is een ingrijpende ervaring. Ik bied een luisterend oor en professionele begeleiding in deze moeilijke periode.'],
    expectations: ['Persoonlijke en empathische begeleiding', 'Informatie en ondersteuning op jouw tempo', 'Doorverwijzing naar gespecialiseerde hulp indien gewenst']
  },
  {
    id: 'ehbk', icon: '🩹', title: 'EHBK lessen',
    paragraphs: ['Eerste Hulp Bij Kinderen — in deze praktische lessen leer je hoe je moet reageren bij noodsituaties met baby\'s en jonge kinderen. Essentiële kennis voor elke ouder en verzorger.'],
    expectations: ['Praktische oefeningen en scenario\'s', 'Hoe reageren bij verslikking, koorts, vallen', 'Basisreanimatie bij baby\'s en kinderen', 'Geschikt voor ouders, grootouders en verzorgers']
  }
]
</script>

<style lang="scss" scoped>
.services {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);
    text-align: center;
    &-inner { @include container; }
  }
  &__subtitle { color: rgba($color-text, 0.7); font-size: 1.1rem; margin-top: 1rem; }
  &__section {
    padding: 4rem 0;
    &--alt { background: rgba($color-secondary, 0.06); }
    &-inner { @include container; max-width: 720px; }
    &-icon { font-size: 2.5rem; margin-bottom: 1rem; }
    h2 { margin-bottom: 1rem; }
    h3 { margin-top: 1.5rem; margin-bottom: 0.75rem; font-size: 1.1rem; }
    p { color: rgba($color-text, 0.8); }
    ul {
      list-style: disc;
      padding-left: 1.5rem;
      margin-bottom: 1.5rem;
      li { margin-bottom: 0.5rem; color: rgba($color-text, 0.8); }
    }
  }
}
</style>
