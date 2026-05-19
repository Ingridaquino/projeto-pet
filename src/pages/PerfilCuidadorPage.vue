<template>
  <section class="profile-layout">
    <div v-if="caretaker" class="profile-container">
      <div class="profile-header card-block">
        <div class="profile-image-shell">
          <img
            :src="caretaker.image || fallbackProfileImage"
            :alt="caretaker.name"
            class="profile-image"
          />
        </div>

        <div class="profile-info">
          <h1>{{ caretaker.name }}</h1>
          <p class="service-type">{{ caretaker.serviceType }}</p>
          <p class="location">{{ caretaker.location }}</p>
          <p class="price">Deslocamento: {{ formatPrice(caretaker.price) }}</p>

          <div class="profile-actions">
            <button
              v-if="canDeleteProfile"
              class="button danger"
              type="button"
              @click="deleteProfile"
            >
              Excluir perfil
            </button>
            <p v-else class="profile-note">
              Este perfil faz parte da demonstração e não pode ser excluído.
            </p>
          </div>

          <div class="pet-types">
            <span v-for="pet in caretaker.petTypes" :key="pet" class="pet-badge">
              {{ pet }}
            </span>
          </div>

          <div class="contact-info">
            <p><strong>E-mail:</strong> {{ caretaker.email }}</p>
            <p><strong>Telefone:</strong> {{ caretaker.phone }}</p>
          </div>

          <div class="about">
            <h3>Sobre</h3>
            <p>{{ caretaker.about }}</p>
          </div>
        </div>
      </div>

      <aside class="comments-section card-block">
        <div class="section-heading">
          <h2>Avaliacoes e comentarios</h2>
          <p>Comente sem login para simular avaliacoes.</p>
        </div>

        <form class="comment-form" @submit.prevent="submitComment">
          <label>
            Seu nome
            <input v-model="commentAuthor" type="text" placeholder="Digite seu nome" required />
          </label>

          <label>
            Sua avaliacao
            <textarea
              v-model="commentText"
              rows="4"
              placeholder="Compartilhe sua experiencia com este cuidador..."
              required
            ></textarea>
          </label>

          <button class="button primary" type="submit">Publicar avaliacao</button>
        </form>

        <div class="comment-feed">
          <article v-if="comments.length === 0" class="no-comments">
            <p>Nenhum comentario ainda. Seja o primeiro a avaliar.</p>
          </article>

          <article v-for="comment in comments" :key="comment.id" class="comment-item">
            <div class="comment-meta">
              <strong>{{ comment.author }}</strong>
              <span class="comment-date">{{ formatDate(comment.createdAt) }}</span>
            </div>
            <p>{{ comment.text }}</p>
          </article>
        </div>
      </aside>
    </div>

    <div v-else class="error-message">
      <p>Perfil nao encontrado.</p>
      <RouterLink to="/cuidadores" class="button primary">Voltar para cuidadores</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { caregivers as seedCaregivers } from '../data/petCare'

const route = useRoute()
const router = useRouter()

const caretaker = ref(null)
const comments = ref([])
const commentAuthor = ref('')
const commentText = ref('')
const fallbackProfileImage = 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200'
const canDeleteProfile = ref(false)

const CARETAKERS_STORAGE_KEY = 'petcare_caretakers'

const getCaretakerId = () => Number(route.params.id)
const getCommentsStorageKey = () => `petcare_comments_${getCaretakerId()}`

const loadCaretaker = () => {
  try {
    const savedCaretakers = JSON.parse(localStorage.getItem(CARETAKERS_STORAGE_KEY)) || []
    const routeId = getCaretakerId()
    const storedCaretaker = savedCaretakers.find((item) => Number(item.id) === routeId) || null

    caretaker.value = storedCaretaker || seedCaregivers.find((item) => Number(item.id) === routeId) || null
    canDeleteProfile.value = Boolean(storedCaretaker)
  } catch (error) {
    console.error('Erro ao carregar perfil:', error)
    caretaker.value = null
    canDeleteProfile.value = false
  }
}

const deleteProfile = () => {
  if (!canDeleteProfile.value) {
    return
  }

  const confirmed = window.confirm(
    'Tem certeza que deseja excluir este perfil? Esta ação nao pode ser desfeita.',
  )

  if (!confirmed) {
    return
  }

  try {
    const savedCaretakers = JSON.parse(localStorage.getItem(CARETAKERS_STORAGE_KEY)) || []
    const routeId = getCaretakerId()
    const filteredCaretakers = savedCaretakers.filter((item) => Number(item.id) !== routeId)

    localStorage.setItem(CARETAKERS_STORAGE_KEY, JSON.stringify(filteredCaretakers))
    localStorage.removeItem(getCommentsStorageKey())

    router.push({ name: 'cuidadores' })
  } catch (error) {
    console.error('Erro ao excluir perfil:', error)
  }
}

const formatPrice = (value) => {
  if (!value && value !== 0) {
    return 'Sob consulta'
  }

  if (typeof value === 'string' && value.includes('R$')) {
    return value
  }

  return `R$ ${value}/h`
}

const loadComments = () => {
  try {
    const stored = localStorage.getItem(getCommentsStorageKey())
    comments.value = stored ? JSON.parse(stored) : []

    if (!Array.isArray(comments.value)) {
      comments.value = []
    }
  } catch (error) {
    console.error('Erro ao carregar comentarios:', error)
    comments.value = []
  }
}

const saveComments = () => {
  try {
    localStorage.setItem(getCommentsStorageKey(), JSON.stringify(comments.value))
  } catch (error) {
    console.error('Erro ao salvar comentarios:', error)
  }
}

const submitComment = () => {
  const author = commentAuthor.value.trim()
  const text = commentText.value.trim()

  if (!author || !text) {
    return
  }

  comments.value.unshift({
    id: Date.now(),
    author,
    text,
    createdAt: new Date().toISOString(),
  })

  commentAuthor.value = ''
  commentText.value = ''
  saveComments()
}

const formatDate = (dateString) => {
  if (!dateString) {
    return 'agora'
  }

  const date = new Date(dateString)

  if (Number.isNaN(date.getTime())) {
    return 'agora'
  }

  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

onMounted(() => {
  loadCaretaker()
  loadComments()
})
</script>

<style scoped>
.profile-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.profile-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

.profile-header {
  display: flex;
  gap: 2rem;
}

.profile-image-shell {
  flex-shrink: 0;
  width: 240px;
  height: 240px;
  border-radius: 12px;
  overflow: hidden;
  background-color: #f0f0f0;
}

.profile-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #777;
}

.profile-info h1 {
  margin: 0;
}

.service-type,
.location,
.price {
  margin: 0.4rem 0;
}

.profile-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin: 1rem 0;
}

.button.danger {
  border: 1px solid rgba(182, 42, 42, 0.22);
  background: linear-gradient(135deg, #d95d5d 0%, #c93f3f 100%);
  color: #fff;
}

.profile-note {
  margin: 0;
  color: rgba(32, 83, 57, 0.68);
  font-size: 0.95rem;
}

.pet-types {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;
}

.pet-badge {
  background-color: #e8f4f8;
  color: #2c3e50;
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
  font-size: 0.9rem;
}

.about {
  margin-top: 1rem;
}

.section-heading {
  margin-bottom: 1rem;
}

.comment-form {
  display: grid;
  gap: 0.8rem;
  margin-bottom: 1rem;
}

.comment-form label {
  display: grid;
  gap: 0.4rem;
}

.comment-form input,
.comment-form textarea {
  width: 100%;
  border: 1px solid #d3d9d4;
  border-radius: 10px;
  padding: 0.75rem;
  font: inherit;
}

.comment-feed {
  display: grid;
  gap: 0.8rem;
}

.no-comments {
  background: #f5f8f5;
  border: 1px solid #dfe8df;
  border-radius: 10px;
  padding: 1rem;
}

.comment-item {
  background: #f5f8f5;
  border: 1px solid #dfe8df;
  border-radius: 10px;
  padding: 1rem;
}

.comment-meta {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.4rem;
}

.comment-date {
  color: #6d7a6d;
  font-size: 0.9rem;
}

.error-message {
  text-align: center;
  padding: 2rem;
}

@media (max-width: 760px) {
  .profile-layout {
    padding: 1rem;
  }

  .profile-header {
    flex-direction: column;
  }

  .profile-image-shell {
    width: 100%;
    height: 220px;
  }
}
</style>
