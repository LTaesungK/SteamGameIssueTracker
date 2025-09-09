<template>
  <header class="nav">
    <strong class="brand">EZReport</strong>
    <div class="spacer" />
    <div v-if="user" class="user">
      <img :src="user.profile?.photos?.[2]?.value || user.profile?.avatarfull" class="avatar" alt="avatar" />
      <span class="name">{{ user.profile?.displayName || user.profile?.personaname }}</span>
      <button class="btn outline" @click="doLogout">Log out</button>
    </div>
    <button v-else class="btn steam" @click="loginWithSteam">Login with Steam</button>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuth } from '../stores/auth.js'

const { user, setLogin } = useAuth()

const loginWithSteam = () => {
  window.location.href = 'http://localhost:3000/auth/steam'
}

import { useRouter } from 'vue-router'
const router = useRouter()

const doLogout = async () => {
  await fetch('http://localhost:3000/logout', { method: 'POST', credentials: 'include' })
  user.value = null
  router.push('/logout')   // 👈 navigate using the router
}

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:3000/me', { credentials: 'include' })
    user.value = res.ok ? (await res.json()).user : null
    // Optionally: setLogin(res.user.steamId, res.user.profile)
  } catch {
    user.value = null
  }
})
</script>

<style scoped>
.nav { display:flex; align-items:center; gap:12px; padding:14px 18px; margin-bottom:0px;
       background:#0b0f19; color:#e5e7eb; border:2px solid #10b981; border-radius:0px; }
.brand { font-weight:800; }
.spacer { flex:1; }
.user { display:flex; align-items:center; gap:.6rem; }
.avatar { width:28px; height:28px; border-radius:9999px; }
.name { font-weight:600; }
.btn { padding:.5rem .9rem; border-radius:.6rem; border:none; cursor:pointer; font-weight:700; }
.btn.steam { background:#10b981; color:#0b0f19; }
.btn.outline { background:transparent; border:1px solid #374151; color:#e5e7eb; }
</style>
