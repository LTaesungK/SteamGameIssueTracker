<template>
  <div class="logout">
    <h1>You have been logged out.</h1>
  <p>Thanks for using {{ siteNameDisplay }}.</p>
    <router-link to="/" class="btn">Return Home</router-link>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useSettings } from '../stores/settings.js'
const { settings, fetchSettings } = useSettings()
onMounted(()=> { if(!settings.value?.siteName) fetchSettings?.() })
const siteNameDisplay = computed(()=> {
  const name = (settings.value?.siteName || '').trim()
  return name || 'this site'
})
</script>

<style scoped>
.logout {
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  min-height:60vh; text-align:center; color:#e5e7eb;
}
h1 { font-size: 2rem; margin-bottom: .5rem; }
p  { margin-bottom: 1rem; }
.btn { padding:.6em 1.2em; border-radius:8px; background:#646cff; color:#e5e7eb; font-weight:700; text-decoration:none; }

@media (max-width: 768px) {
  .logout{
    max-height: 60vh;
  }
  h1, p, .btn {
    font-size: 1rem;
  }
}
</style>
