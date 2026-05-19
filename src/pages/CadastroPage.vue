<template>
  <section class="registration-layout">
    <div class="form-intro card-block">
      <p class="eyebrow">Cadastro</p>
      <h2>Cadastre-se como cuidador</h2>
      <p>Comece a cuidar de pets e ganhe visibilidade na plataforma.</p>
    </div>

    <form class="form-card card-block" @submit.prevent="submitRegistration">
      <div class="field-grid">
        <label>
          Seu Nome
          <input v-model="form.name" type="text" name="nome" placeholder="João Silva" />
        </label>

        <label>
          E-mail
          <input v-model="form.email" type="email" name="email" placeholder="joao@email.com" />
        </label>

        <label>
          Telefone
          <input v-model="form.phone" type="tel" name="telefone" placeholder="(11) 99999-8888" />
        </label>

        <label>
          Localização
          <input v-model="form.location" type="text" name="cidade" placeholder="São Paulo, SP" />
        </label>
      </div>

      <label class="mt">
        Tipo de Serviço
        <select v-model="form.serviceType" name="servico">
          <option disabled value="">Selecione...</option>
          <option>Hospedagem</option>
          <option>Passeio</option>
          <option>Banho e tosa</option>
          <option>Pet sitter</option>
        </select>
      </label>

      <label class="mt">
        Quais tipos de pet você cuida?
        <div class="choice-row">
          <label v-for="pet in petTypes" :key="pet" class="choice-pill">
            <input v-model="form.petTypes" type="checkbox" :value="pet" />
            <span>{{ pet }}</span>
          </label>
        </div>
      </label>

      <label class="mt">
        Preço por deslocamento (R$)
        <input v-model="form.price" type="number" min="0" placeholder="100" />
      </label>

      <label class="mt">
        Sobre você e sua experiência
        <textarea
          v-model="form.about"
          name="mensagem"
          rows="4"
          placeholder="Conte um pouco sobre sua experiência com animais..."
        ></textarea>
      </label>

      <label class="mt">
        Foto para divulgação
        <input type="file" accept="image/*" @change="handleImageUpload" />
      </label>

      <button class="button primary button-cadastro" type="submit">Cadastrar Perfil</button>
    </form>

    <aside class="preview-column">
      <section class="preview-card card-block preview-profile-card">
        <p class="eyebrow">Como ficará na divulgação</p>

        <div class="preview-image-shell preview-profile-image">
          <img
            v-if="previewUrl || defaultPreviewImage"
            :src="previewUrl || defaultPreviewImage"
            alt="Pré-visualização do cuidador"
          />
        </div>

        <div class="preview-profile-content">
          <div class="profile-card-topline">
            <strong>{{ form.name || 'Seu nome aqui' }}</strong>
            <span>⭐ 4.9</span>
          </div>

          <p class="profile-card-meta">{{ form.location || 'Sua cidade' }}</p>
          <p class="profile-card-summary">
            {{ form.about || 'Conte sua experiência para destacar seu perfil.' }}
          </p>

          <div class="tag-row">
            <span v-for="pet in form.petTypes" :key="pet">{{ pet }}</span>
          </div>

          <div class="profile-card-footer">
            <span>{{ formatPreviewPrice(form.price) }}</span>
            <span>{{ form.serviceType || 'Serviço' }}</span>
          </div>
        </div>
      </section>
    </aside>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { reactive, ref } from 'vue'

const router = useRouter()

const petTypes = ['Cães', 'Gatos', 'Pássaros', 'Coelhos']

const form = reactive({
  name: '',
  email: '',
  phone: '',
  location: '',
  serviceType: '',
  petTypes: [],
  price: '',
  about: '',
})

const previewUrl = ref('')
const uploadedImageDataUrl = ref('')
const defaultPreviewImage =
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1200'

const CARETAKERS_STORAGE_KEY = 'petcare_caretakers'

const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Nao foi possivel ler a foto enviada'))
    reader.readAsDataURL(file)
  })

const formatPreviewPrice = (value) => {
  if (!value && value !== 0) {
    return 'Sob consulta'
  }

  if (typeof value === 'string' && value.includes('R$')) {
    return value
  }

  return `R$ ${value}/h`
}

const saveCaretaker = async () => {
  try {
    const caretakers = JSON.parse(localStorage.getItem(CARETAKERS_STORAGE_KEY)) || []
    const image = uploadedImageDataUrl.value || defaultPreviewImage

    const newCaretaker = {
      id: Date.now(),
      rating: 4.9,
      summary: form.about,
      ...form,
      image,
      createdAt: new Date().toISOString(),
    }

    caretakers.push(newCaretaker)
    localStorage.setItem(CARETAKERS_STORAGE_KEY, JSON.stringify(caretakers))

    router.push({ name: 'perfil', params: { id: newCaretaker.id } })
  } catch (error) {
    console.error('Erro ao salvar cuidador:', error)
  }
}

const handleImageUpload = (event) => {
  const [file] = event.target.files || []

  if (!file) {
    previewUrl.value = ''
    uploadedImageDataUrl.value = ''
    return
  }

  previewUrl.value = URL.createObjectURL(file)

  fileToDataUrl(file)
    .then((dataUrl) => {
      uploadedImageDataUrl.value = dataUrl
    })
    .catch((error) => {
      console.error(error)
      uploadedImageDataUrl.value = ''
    })
}

const submitRegistration = async () => {
  if (!form.name || !form.serviceType) {
    alert('Por favor, preencha os campos obrigatórios')
    return
  }

  await saveCaretaker()
}
</script>