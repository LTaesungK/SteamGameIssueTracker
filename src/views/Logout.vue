<template>
  <div class="logout">
    <h1>You have been logged out</h1>
    <p>Thanks for using EZReport.</p>
    <router-link to="/" class="btn">Return Home</router-link>
  </div>
</template>

<script setup>
</script>

<style scoped>
.logout {
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  min-height:60vh; text-align:center; color:#e5e7eb;
}
h1 { font-size: 2rem; margin-bottom: .5rem; }
p  { margin-bottom: 1rem; }
.btn { padding:.6em 1.2em; border-radius:8px; background:#10b981; color:#0b0f19; font-weight:700; text-decoration:none; }
</style>
