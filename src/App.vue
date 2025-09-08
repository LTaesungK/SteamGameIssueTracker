<template>
  <div class="layout">
    <!-- Top navbar -->
    <div class="navbar-wrapper">
      <navBar />
    </div>

    <!-- Body: sidebar on the left, content on the right -->
    <div class="body">
      <aside class="sidebar">
        <barSide />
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
</script>

<style lang="scss">
:root {
  --sidebar-width: 300px;
  --light: #e0e0e0;
  --primary: #666;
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

.app {
  display: flex;
  
  .main-content {
    flex: 1 1 0;
    padding: 2rem;

    @media (max-width: 768px) {
      padding-left: 6rem;
    }

  }

}
</style>
