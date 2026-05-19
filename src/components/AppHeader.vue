<template>
  <header class="topbar">
    <RouterLink class="site-brand" to="/" aria-label="PetCare início">
      <span class="brand-mark" aria-hidden="true">
        <span></span>
      </span>
      <span class="brand-name">PetCare</span>
    </RouterLink>

    <nav class="topbar-nav" aria-label="Navegação principal">
      <RouterLink to="/cuidadores">Cuidadores</RouterLink>
      <RouterLink to="/cadastro">Cadastro</RouterLink>
    </nav>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>