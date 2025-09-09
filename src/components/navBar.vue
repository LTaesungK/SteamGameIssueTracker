<template>
  <nav class="nav">
    <div class="brand">Steam Game Issue Tracker</div>
    <div class="spacer"></div>
    <div class="user">
      <span class="name" v-if="user">{{ user.profile?.personaname }}</span>
      <img v-if="user" :src="user.profile?.avatar" class="avatar" alt="avatar" />
      <button v-if="!user" class="btn steam" @click="loginWithSteam">Login with Steam</button>
      <button v-if="user" class="btn outline" @click="logout">Logout</button>
    </div>
  </nav>
</template>

<script setup>
import { useAuth } from '../stores/auth.js'
import { computed } from 'vue'

const { user, logout } = useAuth()

function loginWithSteam() {
  window.location.href = 'http://localhost:3000/auth/steam'
}
</script>

<style scoped>
.nav { 
  display: flex; 
  align-items: center; 
  gap: 12px; 
  padding: 14px 18px; 
  margin-bottom: 0px;
  background: #0b0f19; 
  color: #e5e7eb; 
  border: 2px solid #10b981; 
  border-radius: 0px; /* sharp corners */
}
.brand { font-weight:800; }
.spacer { flex:1; }
.user { display:flex; align-items:center; gap:.6rem; }
.avatar { width:28px; height:28px; border-radius:9999px; }
.name { font-weight:600; }
.btn { padding:.5rem .9rem; border-radius:.6rem; border:none; cursor:pointer; font-weight:700; }
.btn.steam { background:#10b981; color:#0b0f19; }
.btn.outline { background:transparent; border:1px solid #374151; color:#e5e7eb; }
</style>