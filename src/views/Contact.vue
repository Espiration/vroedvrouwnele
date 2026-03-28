<template>
  <main id="main-content" class="contact">
    <section class="contact__hero">
      <div class="contact__hero-inner">
        <AnimateOnScroll>
          <h1>Contact</h1>
          <p class="contact__subtitle">Heb je vragen of wil je een afspraak maken? Neem gerust contact op.</p>
        </AnimateOnScroll>
      </div>
    </section>
    <section class="contact__content">
      <div class="contact__inner">
        <AnimateOnScroll>
          <div class="contact__form-wrapper">
            <h2>Stuur een bericht</h2>
            <form v-if="!submitted" :action="formspreeUrl" method="POST" class="contact__form" @submit.prevent="handleSubmit">
              <input type="text" name="_gotcha" style="display:none" />
              <div class="contact__field">
                <label for="name">Naam *</label>
                <input id="name" v-model="form.name" type="text" name="name" required placeholder="Je naam" />
              </div>
              <div class="contact__field">
                <label for="email">E-mail *</label>
                <input id="email" v-model="form.email" type="email" name="email" required placeholder="je@email.be" />
              </div>
              <div class="contact__field">
                <label for="phone">Telefoon</label>
                <input id="phone" v-model="form.phone" type="tel" name="phone" placeholder="Optioneel" />
              </div>
              <div class="contact__field">
                <label for="message">Bericht *</label>
                <textarea id="message" v-model="form.message" name="message" required minlength="10" rows="5" placeholder="Schrijf hier je bericht..." />
              </div>
              <p v-if="error" class="contact__error">{{ error }}</p>
              <AppButton type="submit" variant="primary" :disabled="submitting">
                {{ submitting ? 'Versturen...' : 'Verstuur bericht' }}
              </AppButton>
            </form>
            <div v-else class="contact__success">
              <h3>Bedankt voor je bericht!</h3>
              <p>We nemen zo snel mogelijk contact op.</p>
            </div>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll>
          <div class="contact__info">
            <h2>Afspraak maken</h2>
            <p>Wil je een afspraak boeken? Dat kan eenvoudig via Doctena.</p>
            <AppButton :href="doctenaUrl" variant="primary">Afspraak maken</AppButton>
            <h3>Werkgebied</h3>
            <p>Landen, Gingelom, Tienen, Glabbeek, Linter, Zoutleeuw en Hoegaarden.</p>
            <div class="contact__map">
              <iframe title="Kaart van werkgebied" width="100%" height="300" frameborder="0" scrolling="no" src="https://www.openstreetmap.org/export/embed.html?bbox=4.9%2C50.7%2C5.2%2C50.85&layer=mapnik&marker=50.7475%2C5.0808" loading="lazy" />
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, reactive } from 'vue'
import AnimateOnScroll from '@/components/shared/AnimateOnScroll.vue'
import AppButton from '@/components/shared/AppButton.vue'

const doctenaUrl = import.meta.env.VITE_DOCTENA_URL || '#'
const formspreeUrl = import.meta.env.VITE_FORMSPREE_URL || '#'
const form = reactive({ name: '', email: '', phone: '', message: '' })
const submitting = ref(false)
const submitted = ref(false)
const error = ref('')

async function handleSubmit() {
  error.value = ''
  submitting.value = true
  try {
    const response = await fetch(formspreeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, message: form.message })
    })
    if (response.ok) { submitted.value = true }
    else { error.value = 'Er ging iets mis. Probeer het later opnieuw.' }
  } catch {
    error.value = 'Kan geen verbinding maken. Controleer je internetverbinding.'
  } finally {
    submitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.contact {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);
    text-align: center;
    &-inner { @include container; }
  }
  &__subtitle { color: rgba($color-text, 0.7); font-size: 1.1rem; margin-top: 1rem; }
  &__content { padding: 4rem 0; }
  &__inner {
    @include container;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    @include tablet { grid-template-columns: 1fr 1fr; }
  }
  &__form { display: flex; flex-direction: column; gap: 1.25rem; }
  &__field {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    label { font-weight: $font-weight-semibold; font-size: 0.9rem; }
    input, textarea {
      padding: 0.75rem 1rem;
      border: 2px solid rgba($color-primary, 0.2);
      border-radius: 8px;
      background: $color-white;
      font-size: 1rem;
      transition: border-color $transition-hover;
      &:focus { outline: none; border-color: $color-accent; }
    }
  }
  &__error { color: #c0392b; font-size: 0.9rem; font-weight: $font-weight-semibold; }
  &__success {
    text-align: center;
    padding: 2rem;
    background: rgba($color-secondary, 0.1);
    border-radius: 12px;
    h3 { color: $color-secondary; margin-bottom: 0.5rem; }
  }
  &__info {
    h2 { margin-bottom: 0.75rem; }
    h3 { margin-top: 2rem; margin-bottom: 0.5rem; }
    p { color: rgba($color-text, 0.75); margin-bottom: 1rem; }
  }
  &__map {
    margin-top: 1rem;
    border-radius: 12px;
    overflow: hidden;
    border: 2px solid rgba($color-primary, 0.15);
    iframe { display: block; }
  }
}
</style>
