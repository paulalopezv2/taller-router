<script setup>
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <div style="padding: 16px">
    <h2 style="margin-bottom: 12px;">🛠️ Taller Automotriz</h2>

    <nav style="display:flex; gap: 12px; margin-bottom: 18px;">
      <router-link to="/inventario">Inventario</router-link>
      <router-link to="/nuevo-ingreso">Nuevo Ingreso</router-link>
    </nav>

    <router-view />
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
