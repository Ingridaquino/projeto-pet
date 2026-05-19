import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '../pages/LandingPage.vue'
import CadastroPage from '../pages/CadastroPage.vue'
import PerfilCuidadorPage from '../pages/PerfilCuidadorPage.vue'
import CuidadoresPage from '../pages/CuidadoresPage.vue'

const routes = [
  {
    path: '/',
    name: 'landing',
    component: LandingPage,
  },
  {
    path: '/cadastro',
    name: 'cadastro',
    component: CadastroPage,
  },
  {
    path: '/cuidadores',
    name: 'cuidadores',
    component: CuidadoresPage,
  },
  {
    path: '/perfil/:id',
    name: 'perfil',
    component: PerfilCuidadorPage,
  },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})