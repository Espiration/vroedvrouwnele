<template>
  <main id="main-content" class="privacy">
    <section class="privacy__hero">
      <div class="privacy__hero-inner"><h1>Privacybeleid</h1></div>
    </section>
    <section class="privacy__content">
      <div class="privacy__inner">
        <h2>Welke gegevens verzamelen we?</h2>
        <p>Via het contactformulier op deze website verzamelen we de volgende gegevens: naam, e-mailadres, telefoonnummer (optioneel) en je bericht.</p>
        <h2>Waarvoor gebruiken we deze gegevens?</h2>
        <p>Je gegevens worden uitsluitend gebruikt om je vraag of bericht te beantwoorden. We delen je gegevens niet met derden, behalve met Formspree die het contactformulier technisch verwerkt.</p>
        <h2>Cookies</h2>
        <p>Deze website maakt geen gebruik van cookies en plaatst geen tracking-software.</p>
        <h2>Externe diensten</h2>
        <p>We gebruiken de volgende externe diensten:</p>
        <ul>
          <li><strong>Formspree</strong> — voor de verwerking van het contactformulier</li>
          <li><strong>OpenStreetMap</strong> — voor de kaart op de contactpagina (geen tracking)</li>
          <li><strong>Doctena Sanmax</strong> — voor het boeken van afspraken (externe website)</li>
        </ul>
        <h2>Je rechten</h2>
        <p>Je hebt het recht om je gegevens in te zien, te corrigeren of te laten verwijderen. Neem hiervoor contact op via het contactformulier of per e-mail.</p>
        <h2>Contact</h2>
        <p>Heb je vragen over dit privacybeleid? <router-link to="/contact">Neem contact op.</router-link></p>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.privacy {
  &__hero {
    padding: 4rem 0 2rem;
    background: rgba($color-primary, 0.08);
    text-align: center;
    &-inner { @include container; }
  }
  &__content { padding: 4rem 0; }
  &__inner {
    @include container;
    max-width: 720px;
    h2 { margin-top: 2rem; margin-bottom: 0.75rem; &:first-child { margin-top: 0; } }
    p { color: rgba($color-text, 0.8); }
    ul {
      list-style: disc;
      padding-left: 1.5rem;
      margin-bottom: 1rem;
      li { margin-bottom: 0.5rem; color: rgba($color-text, 0.8); }
    }
    a { color: $color-accent; font-weight: $font-weight-semibold; &:hover { text-decoration: underline; } }
  }
}
</style>
