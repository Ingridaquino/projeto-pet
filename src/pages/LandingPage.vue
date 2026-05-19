<template>
  <div class="landing-page">
    <section class="hero-card hero-grid hero-home">
      <div class="hero-copy">
        <p class="eyebrow badge-pill">Profissionais Verificados</p>
        <h2>Cuidadores de Confiança para seu Melhor Amigo</h2>
        <p class="lead">
          Encontre tutores e babás experientes que tratam seu pet com todo o amor que ele merece.
        </p>

        <div class="hero-actions">
          <RouterLink class="button primary" to="/cuidadores">Encontrar Cuidador</RouterLink>
          <RouterLink class="button secondary" to="/cadastro">Cadastrar-se</RouterLink>
        </div>

        <ul class="stats-list">
          <li v-for="fact in featuredFacts" :key="fact.label">
            <strong>{{ fact.value }}</strong>
            <span>{{ fact.label }}</span>
          </li>
        </ul>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <div class="hero-visual-card">
          <img
            src="https://images.pexels.com/photos/406014/pexels-photo-406014.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Cachorro real em destaque"
          />
        </div>
        <div class="floating floating-top">🐾</div>
        <div class="floating floating-bottom">🐶</div>
      </div>
    </section>

    <section class="winter-section card-block">
      <div class="section-heading">
        <p class="eyebrow badge-pill">Cuidados no inverno</p>
        <h3>Proteja seu pet nos dias frios</h3>
        <p>
          No inverno, pequenos ajustes na rotina evitam desconforto e ajudam cães e gatos a ficarem seguros e saudáveis.
        </p>
      </div>

      <div class="winter-grid">
        <article class="winter-card">
          <h4>O que tutores devem observar</h4>
          <ul>
            <li>Evite banhos muito frequentes e seque bem após a higiene.</li>
            <li>Use caminhas, mantas e roupas apenas quando o pet aceitar bem.</li>
            <li>Prefira passeios curtos nos horários menos frios do dia.</li>
            <li>Observe tremores, apatia e patas geladas com atenção.</li>
          </ul>
        </article>

        <div class="winter-gallery">
          <figure v-for="tip in winterTips" :key="tip.title" class="winter-shot">
            <img :src="tip.image" :alt="tip.title" />
            <figcaption>
              <strong>{{ tip.title }}</strong>
              <span>{{ tip.text }}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { featuredFacts, seasonalTips } from '../data/petCare'

const winterTips = seasonalTips.filter((tip) => tip.title === 'Inverno' || tip.title === 'Outono')
</script>

<style scoped>
.winter-section {
  margin-top: 22px;
  padding: 28px;
}

.winter-section h3 {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  color: #17492f;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
}

.winter-section p {
  max-width: 68ch;
}

.winter-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 18px;
  align-items: stretch;
}

.winter-card,
.winter-shot {
  border-radius: 24px;
  border: 1px solid rgba(30, 65, 47, 0.08);
  background: rgba(250, 253, 248, 0.92);
  box-shadow: 0 16px 36px rgba(70, 109, 78, 0.08);
}

.winter-card {
  padding: 22px;
}

.winter-card h4 {
  margin: 0 0 14px;
  color: #17492f;
  font-size: 1.1rem;
}

.winter-card ul {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 12px;
  color: rgba(32, 83, 57, 0.78);
  line-height: 1.6;
}

.winter-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.winter-shot {
  overflow: hidden;
}

.winter-shot img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.winter-shot figcaption {
  display: grid;
  gap: 6px;
  padding: 14px;
}

.winter-shot strong {
  color: #17492f;
}

.winter-shot span {
  color: rgba(32, 83, 57, 0.72);
  line-height: 1.5;
}

@media (max-width: 880px) {
  .winter-grid {
    grid-template-columns: 1fr;
  }

  .winter-gallery {
    grid-template-columns: 1fr;
  }
}
</style>
