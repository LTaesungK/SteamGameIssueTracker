<template>
  <header class="nav">
    <strong class="brand">EZReport</strong>
    <div class="spacer" />
    <div v-if="user" class="user">
      <router-link v-if="!isOnSubmitReport" class="btn steam" to="/submitreport">
        <span class="material-icons" style="vertical-align:middle; margin-right:.5rem">add_task</span>
        <span class="text">Create Report</span>
      </router-link>
      <img :src="user.profile?.photos?.[2]?.value || user.profile?.avatarfull" class="avatar" alt="avatar" />
      <span class="name">{{ user.profile?.displayName || user.profile?.personaname }}</span>
      <button class="btn outline" @click="handleLogout">Log out</button>
    </div>
    <button v-else class="btn steam image-btn" @click="loginWithSteam" aria-label="Login with Steam">
  <img src="../assets/STEAMSignIn.png" alt="Login with Steam" />
    </button>
  </header>
</template>

<script setup>
import { useAuth } from '../stores/auth.js'
import { useRoute, useRouter } from 'vue-router'
import { computed, onMounted } from 'vue'

const { user, setLogin, logout } = useAuth()
const router = useRouter()
const route = useRoute()

const isOnSubmitReport = computed(() => route.path === '/submitreport')

const loginWithSteam = () => {
  window.location.href = 'http://localhost:3000/auth/steam'
}


const handleLogout = async () => {
  await fetch('http://localhost:3000/logout', {
    method: 'POST',
    credentials: 'include'
  })
  logout()
  router.push('/logout')
}

const createReport = () => {
  router.push('/report')
}

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:3000/me', { credentials: 'include' })
    if (res.ok) {
      const data = await res.json()
      setLogin(data.user.steamId, data.user.profile, data.user.isAdmin)
    } else {
      logout()
    }
  } catch {
    logout()
  }
})
</script>

<style scoped>
/* Navbar fixed to top and uses --nav-height from root */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--nav-height);
  padding: 0 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  background: #333;
  color: #e5e7eb;
  border-radius: 0;
  z-index: 1000;
}
.nav .brand { margin-left: 8px; }
.brand { font-weight: 800; }
.spacer { flex: 1; }
.user { display: flex; align-items: center; gap: .6rem; }
.avatar { width: 28px; height: 28px; border-radius: 9999px; }
.name { font-weight: 600; }
.btn { padding: .5rem .9rem; border-radius: .6rem; border: none; cursor: pointer; font-weight: 700; }
.image-btn { padding: 0; display: inline-flex; align-items: center; justify-content: center; }
.image-btn img { height: 36px; width: auto; display: block; }
.btn.steam { background: #646cff; color: #e5e7eb; }
.btn.outline { background: transparent; border: 1px solid #646cff; color: #e5e7eb; }
</style>
