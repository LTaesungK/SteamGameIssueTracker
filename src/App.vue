<template>
  <div class="layout">

    <div class="navbar-wrapper">
      <navBar @toggle-sidebar="onToggleSidebar" />
    </div>

    <div class="body">
      <aside class="sidebar">
        <barSide ref="sidebarRef" />
      </aside>

      <main class="main-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import navBar from './components/navBar.vue'
import barSide from './components/barSide.vue'
import { ref } from 'vue'

const sidebarRef = ref(null)

const onToggleSidebar = () => {
  if (sidebarRef.value && sidebarRef.value.toggleFromParent) sidebarRef.value.toggleFromParent()
}
</script>

<style lang="scss">
:root {
  --sidebar-width: 64px;
  --nav-height: 64px;
  --light: #e0e0e0;
  --primary: #666;
  --nav-bg: #333333;
  --sidebar-bg: #333333;
  color-scheme: light dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #242424;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* {
  margin : 0;
  padding: 0;
  box-sizing: border-box;
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;

}

button { 
  cursor: pointer;
  background: none;
  border: none;
  outline: none;  
}

.layout, html, body, #app {
  height: 100%;
  overflow: auto;
  background: var(--app-bg-image) center/cover fixed, #242424;
}
.body {
  display: block;
  min-height: 100%;
}

.navbar-wrapper {
  height: var(--nav-height);
}

.sidebar {
  position: fixed;
  left: 0;
  top: var(--nav-height);
  height: calc(100vh - var(--nav-height));
  width: var(--sidebar-width);
  pointer-events: auto;
}

.main-content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 2rem;
  padding-left: calc(var(--sidebar-width) + 1rem);
  height: calc(100vh - var(--nav-height));
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

@media (max-width: 768px) {
  .main-content {
    padding-left: 1rem;
    padding-right: 1rem;
    max-width: 100%;
  }
  .sidebar {
    width: 0;
    left: 0;
    top: var(--nav-height);
    height: calc(100vh - var(--nav-height));
  }
}

</style>
