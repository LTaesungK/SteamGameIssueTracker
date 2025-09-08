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
/* ------- globals / variables ------- */
:root {
  --sidebar-width: 300px;

  color-scheme: light dark;
  color: rgba(255,255,255,0.87);
  background-color: #242424;

  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

/* ------- page layout ------- */
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* navbar stays at top of scroll without overlapping */
.navbar-wrapper {
  position: sticky;     /* stays at top while scrolling */
  top: 0;
  z-index: 10;
  background: #0b0f19;  /* give it a solid bg so it’s visible */
  border-bottom: 1px solid #374151;
}

/* two-column body */
.body {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;        /* allow children to shrink properly */
}

/* sidebar column: fixed width (NOT position:fixed) */
.sidebar {
  flex: 0 0 var(--sidebar-width);
  width: var(--sidebar-width);
  min-width: var(--sidebar-width);
  background: #1f2937;  /* subtle dark bg so you can see it */
  /* optional: add scroll if your sidebar is tall */
  overflow-y: auto;
}

/* main content takes remaining width */
.main-content {
  flex: 1 1 auto;
  min-width: 0;
  padding: 1.5rem;
}
</style>
