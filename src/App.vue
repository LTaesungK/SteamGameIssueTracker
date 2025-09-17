<template>
  <div class="layout">
    
    <div class="navbar-wrapper">
      <navBar />
    </div>

    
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
  --nav-height: 64px; /* height of the top navbar — adjust if needed */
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

/* layout container handled by .body and other elements */

.layout, html, body, #app {
  height: 100%;
  overflow: hidden;
}

.body {
  display: block; /* keep sidebar fixed; main content will be centered independently */
  min-height: 100%;
}

.navbar-wrapper {
  height: var(--nav-height);
}

.sidebar {
  position: fixed; /* keep sidebar visible while page scrolls */
  left: 0;
  top: var(--nav-height); /* sit below the navbar */
  height: calc(100vh - var(--nav-height));
  width: var(--sidebar-width);
  pointer-events: auto;
}

.main-content {
  max-width: 1100px; /* content width to center */
  margin: 0 auto; /* center in viewport, ignoring sidebar width */
  padding: 2rem;
  /* add safe left padding so content isn't obscured by the sidebar on small screens */
  padding-left: calc(2rem + var(--sidebar-width) / 8);
  height: calc(100vh - var(--nav-height));
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

@media (max-width: 768px) {
  .main-content {
    padding-left: 6rem;
    max-width: 95%;
  }
}

</style>
