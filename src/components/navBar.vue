<template>
  <header class="nav">
    <button class="mobile-menu" aria-label="Open menu" @click="$emit('toggle-sidebar')">
      <span class="material-icons">menu</span>
    </button>
  <strong class="brand">{{ settings.siteName }}</strong>
    <div class="spacer" />
    <div v-if="user" class="user">
      <img :src="user.profile?.photos?.[2]?.value || user.profile?.avatarfull" class="avatar" alt="avatar" />
      <span
        class="name"
        :title="user.profile?.displayName || user.profile?.personaname"
      >{{ user.profile?.displayName || user.profile?.personaname }}</span>
      <button class="btn outline logout-btn" @click="handleLogout">LOG OUT</button>
    </div>
    <button v-else class="btn steam image-btn" @click="loginWithSteam" aria-label="Login with Steam">
      <img src="../assets/STEAMSignIn.png" alt="Login with Steam" />
    </button>
  </header>
</template>

<script setup>
const emit = defineEmits(['toggle-sidebar'])
import { useAuth } from '../stores/auth.js'
import { useRoute, useRouter } from 'vue-router'
import { computed, onMounted } from 'vue'
import { useSettings } from '../stores/settings.js'

const { settings } = useSettings()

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
  background: var(--nav-bg, #333);
  backdrop-filter: blur(var(--nav-blur,24px)) saturate(170%);
  -webkit-backdrop-filter: blur(var(--nav-blur,24px)) saturate(170%);
  color: #e5e7eb;
  border-radius: 0;
  z-index: 999;
  overflow: hidden;
}
.nav, .nav .brand, .nav .user, .nav .btn, .nav .name {
  font-family: 'Michroma', 'Fira Sans', system-ui, sans-serif;
  letter-spacing: .5px;
}
.mobile-menu { display: none; background: none; border: none; color: inherit; }
.mobile-menu .material-icons { font-size: 1.6rem }

@media (max-width: 1200px) {
  .brand { font-size: 0.95rem }
  .user .text { display: none }
}

@media (max-width: 1200px) {
  .mobile-menu { display: inline-flex; margin-right: .5rem }
}
.nav .brand { margin-left: 8px; }
.brand { font-weight: 800; }
.spacer { flex: 1 1 auto;
min-width: 0; }
.user {
  display: flex;
  align-items: center;
  gap: .6rem;
  max-width: min(48vw, 420px);   
  min-width: 0;                 
  overflow-x: hidden;
  overflow-y: visible;
  flex-shrink: 1;
}
.avatar { width: 28px; height: 28px; border-radius: 9999px; }
.name {
  flex: 1 1 auto;
  min-width: 0;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 600;
  line-height: 1.3;
}
.logout-btn {
  flex: 0 0 auto;
  white-space: nowrap;
  padding: .45rem .8rem;
}

/*
@media (max-width: 568px) {
  .user { max-width: min(55vw, 340px); }
  .user .name { max-width: 32ch; }
}

/*
@media (max-width: 560px) {
  .user .name { display: none; }
  .user { max-width: fit-content; }
}
*/
.image-btn img { height: 36px; width: auto; display: block; }
.btn { padding: .5rem .9rem; border-radius: .6rem; border: none; cursor: pointer; font-weight: 700; }
.image-btn { padding: 0; display: inline-flex; align-items: center; justify-content: center; }
.btn.steam { background: #646cff; color: #e5e7eb; }
.btn.outline { background: transparent; border: 1px solid #646cff; color: #e5e7eb; }

.btn, .btn .text { text-decoration: none; text-decoration-skip-ink: none; }

.btn.steam { box-shadow: none; }
.btn.steam:hover,
.btn.steam:focus,
.btn.steam:focus-visible {
  box-shadow: 0 18px 60px rgba(100,108,255,0.60), 0 10px 30px rgba(100,108,255,0.40), 0 4px 12px rgba(100,108,255,0.22) inset;
}
.btn.steam:active { box-shadow: 0 12px 40px rgba(100,108,255,0.50), 0 6px 18px rgba(100,108,255,0.34) inset; }

.btn { transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease, transform 90ms ease, box-shadow 240ms ease; }

.btn.outline:hover,
.btn.outline:focus,
.btn.outline:focus-visible {
  background: #646cff;
  color: #e5e7eb;
  border-color: transparent;
}

.btn.outline:active {
  transform: translateY(1px);
}
</style>
