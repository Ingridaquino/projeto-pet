<template>
  <section class="caregivers-page">
    <div class="caregivers-hero card-block">
      <p class="eyebrow badge-pill">Cuidadores próximos</p>
      <h2>Encontre vários perfis disponíveis</h2>
      <p>
        Veja perfis cadastrados, compare serviços e abra a página de cada cuidador para ler ou publicar comentários.
      </p>
    </div>

    <section class="caregivers-toolbar card-block">
      <div class="chips-row">
        <button
          v-for="chip in filters"
          :key="chip"
          class="chip"
          :class="{ active: activeFilter === chip }"
          type="button"
          @click="activeFilter = chip"
        >
          {{ chip }}
        </button>
      </div>
    </section>

    <section class="caregivers-grid caregivers-grid-list">
      <RouterLink
        v-for="caregiver in filteredProfiles"
        :key="caregiver.id"
        class="profile-card card-block"
        :to="{ name: 'perfil', params: { id: caregiver.id } }"
      >
        <div class="profile-card-visual">
          <img v-if="caregiver.image" :src="caregiver.image" :alt="caregiver.name" />
          <div v-else class="profile-card-placeholder">
            {{ caregiver.name.charAt(0) }}
          </div>
        </div>

        <div class="profile-card-content">
          <div class="profile-card-topline">
            <strong>{{ caregiver.name }}</strong>
            <span>⭐ {{ caregiver.rating.toFixed(1) }}</span>
          </div>
          <p class="profile-card-meta">{{ caregiver.city || caregiver.location }}</p>
          <p class="profile-card-summary">{{ caregiver.summary || caregiver.about }}</p>

          <div class="tag-row">
            <span v-for="pet in caregiver.pets || caregiver.petTypes" :key="pet">
              {{ pet }}
            </span>
          </div>

          <div class="profile-card-footer">
            <span>{{ formatPrice(caregiver.price) }}</span>
            <span>Ver perfil</span>
          </div>
        </div>
      </RouterLink>
    </section>

    <p v-if="!filteredProfiles.length" class="empty-state">
      Nenhum perfil encontrado com esse filtro.
    </p>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { caregivers as seedCaregivers } from '../data/petCare'

const CARETAKERS_STORAGE_KEY = 'petcare_caretakers'

const filters = ['Todos', 'Cães', 'Gatos', 'Pássaros', 'Coelhos']
const activeFilter = ref('Todos')
const storedCaregivers = ref([])

const loadStoredCaretakers = () => {
  try {
    const stored = localStorage.getItem(CARETAKERS_STORAGE_KEY)
    storedCaregivers.value = stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Erro ao carregar perfis:', error)
    storedCaregivers.value = []
  }
}

const normalizedStored = computed(() =>
  storedCaregivers.value.map((caregiver) => ({
    ...caregiver,
    city: caregiver.location,
    rating: caregiver.rating || 4.9,
    summary: caregiver.about,
    pets: caregiver.petTypes,
  })),
)

const allProfiles = computed(() => [...normalizedStored.value, ...seedCaregivers])

const formatPrice = (value) => {
  if (!value && value !== 0) {
    return 'Sob consulta'
  }

  if (typeof value === 'string' && value.includes('R$')) {
    return value
  }

  return `R$ ${value}/h`
}

const filteredProfiles = computed(() => {
  if (activeFilter.value === 'Todos') {
    return allProfiles.value
  }

  return allProfiles.value.filter((caregiver) => {
    const pets = caregiver.pets || caregiver.petTypes || []
    return pets.includes(activeFilter.value)
  })
})

onMounted(loadStoredCaretakers)
</script>