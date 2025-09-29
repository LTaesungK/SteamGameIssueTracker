<template>
  <teleport to="body">
    <div v-if="isOpen" class="sidebar-backdrop" @click="close" />
  </teleport>

  <teleport to="body">
  <aside :class="['icon-sidebar', { open: isOpen }]" role="navigation" aria-label="Main">
      <nav class="menu">
      <router-link class="icon-button" to="/" title="Reports" @click="onLinkClick">
        <span class="material-icons">home</span>
        <span class="label" aria-hidden="true">Reports</span>
      </router-link>

      <router-link class="icon-button" to="/submitreport" title="Create Report" @click="onLinkClick">
        <span class="material-icons">add_task</span>
        <span class="label" aria-hidden="true">Create Report</span>
      </router-link>

      <router-link class="icon-button" to="/about" title="About" @click="onLinkClick">
        <span class="material-icons">contact_page</span>
        <span class="label" aria-hidden="true">About</span>
      </router-link>

      <button v-if="user?.isAdmin" :class="['icon-button','admin-toggle-btn', viewAsUser ? 'user-view' : 'admin-view']" @click="toggleView" :title="viewAsUser ? 'Viewing as user' : 'Viewing as admin'">
        <span class="material-icons">{{ viewAsUser ? 'toggle_off' : 'toggle_on' }}</span>
        <span class="label" aria-hidden="true">{{ viewAsUser ? 'User View' : 'Admin View' }}</span>
      </button>

      <router-link v-if="canSeeAdmin" class="icon-button admin-settings-btn" to="/admin-settings" title="Admin Settings" @click="onLinkClick">
        <span class="material-icons">settings</span>
        <span class="label" aria-hidden="true">Admin Settings</span>
      </router-link>

      <router-link v-if="canSeeAdmin" class="icon-button infographics-btn" to="/infographics" title="Infographics" @click="onLinkClick">
        <span class="material-icons">insert_chart</span>
        <span class="label" aria-hidden="true">Infographics</span>
      </router-link>
      </nav>
    </aside>
  </teleport>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuth } from '../stores/auth.js'
import { useSettings } from '../stores/settings.js'

const isOpen = ref(false)
const { user, viewAsUser, toggleViewAsUser } = useAuth()
const { settings } = useSettings()

const canSeeAdmin = computed(() => !!user.value?.isAdmin && !viewAsUser.value)

function toggleFromParent() {
  isOpen.value = !isOpen.value
}

function close() {
  isOpen.value = false
}

function onLinkClick() {
  if (window.matchMedia && window.matchMedia('(max-width: 768px)').matches) {
    close()
  }
}

defineExpose({ toggleFromParent })

const toggleView = () => toggleViewAsUser()
</script>

<style lang="scss" scoped>
.icon-sidebar {
  position: fixed;
  left: 0;
  top: var(--nav-height);
  height: calc(100vh - var(--nav-height));
  width: var(--sidebar-width);
  background: var(--sidebar-bg, #333);
  color: var(--light);
  display: flex;
  align-items: flex-start;
  z-index: 999;
  padding-top: 0.75rem;
  backdrop-filter: blur(var(--sidebar-blur, 24px)) saturate(170%);
  -webkit-backdrop-filter: blur(var(--sidebar-blur, 24px)) saturate(170%);
  border-right: var(--sidebar-border, 1px solid rgba(255,255,255,0.08));
}

.icon-sidebar .menu {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
  align-items: center;
}

.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  --icon-size: 48px;
  width: var(--icon-size);
  height: var(--icon-size);
  color: var(--light);
  text-decoration: none;
  border-radius: 8px;
}

.icon-button:hover { background: rgba(255,255,255,0.10) }

.icon-button { position: relative }
.icon-button .label {
  position: absolute;
  left: calc(100% + 0.5rem);
  top: 50%;
  transform: translateY(-50%) translateX(-4px);
  height: var(--icon-size);
  min-width: 140px;
  max-width: calc(100vw - var(--icon-size) - 3rem);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  background: rgba(255,255,255,0.10);
  padding: 0 0.6rem;
  border-radius: 8px;
  color: var(--light);
  font-size: 0.95rem;
  font-family: 'Michroma', 'Fira Sans', system-ui, sans-serif;
  letter-spacing: .5px;
  line-height: 1;
  text-align: center;
  opacity: 0;
  pointer-events: none;
  overflow: hidden;
  transition: opacity 260ms cubic-bezier(.2,.9,.2,1), transform 260ms cubic-bezier(.2,.9,.2,1);
}

.icon-button:hover .label {
  opacity: 1;
  transform: translateY(-50%) translateX(0);
}

.admin-toggle-btn { background: transparent; border: none; color: inherit }

.admin-view .material-icons { color: #991b1b }
.admin-view:hover { background: rgba(255,255,255,0.10); border-radius: 8px }
.admin-view:hover .material-icons { color: #991b1b }

.user-view .material-icons { color: #16a34a }
.user-view:hover { background: rgba(255,255,255,0.10); border-radius: 8px }
.user-view:hover .material-icons { color: #16a34a }

.infographics-btn .material-icons { color: #991b1b }
.infographics-btn:hover { background: rgba(255,255,255,0.10); border-radius: 8px }
.infographics-btn:hover .material-icons { color: #991b1b }

.admin-settings-btn .material-icons { color: #991b1b }
.admin-settings-btn:hover { background: rgba(255,255,255,0.10); border-radius: 8px }
.admin-settings-btn:hover .material-icons { color: #991b1b }

@media (max-width: 1200px) {
  .icon-sidebar { width: 56px }
  .icon-button { --icon-size: 44px; width: var(--icon-size); height: var(--icon-size); }
  .icon-button .label { display: none }
}

@media (max-width: 1200px) {
  .icon-sidebar {
    transform: translateX(-100%);
    transition: transform 240ms cubic-bezier(.2,.9,.2,1);
    width: 200px;
    left: 0;
    z-index: 10010;
    pointer-events: auto;
  }

  .icon-sidebar.open {
    transform: translateX(0);
  }

  .sidebar-backdrop {
    z-index: 10000;
    top: var(--nav-height, 64px);
  }

  .icon-sidebar .icon-button {
    pointer-events: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .icon-button .label { transition: none !important }
}

@media (max-width: 1200px) {
  .icon-sidebar {
    width: 56px !important;
  }

  .icon-sidebar.open {
    width: 72px !important;
  }

  .icon-sidebar { transform: translateX(-100%); }
  .icon-sidebar.open { transform: translateX(0); }
}
</style>