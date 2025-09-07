<template>

  <main class="home-page">
        <h1>Home</h1>
        <p>Display Number of Bugs By Type here</p>
        <p>Steam Login Button Here</p>
    </main>
  
</template>

<script setup>
/*
import { ref, onMounted } from 'vue'
const API = 'http://localhost:5000/api/bugs'
const bugs = ref([])
const loading = ref(false)
const error = ref('')

async function loadBugs() {
  loading.value = true; error.value = ''
  try {
    const res = await fetch(API)
    bugs.value = await res.json()
  } catch (e) {
    error.value = 'Failed to load bugs'
  } finally {
    loading.value = false
  }
}

async function addSample() {
  error.value = ''
  try {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Sample bug from UI', severity: 'LOW' }),
    })
    await loadBugs()
  } catch {
    error.value = 'Failed to create bug'
  }
}

onMounted(loadBugs)
*/
</script>


<style lang="scss" scoped>

.home-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    padding-top: 1rem;
    position: relative;
    z-index: 1;
}

button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  background-color: #1a1a1a;
  cursor: pointer;
  transition: border-color 0.25s;
}
button:hover {
  border-color: #646cff;
}
button:focus,
button:focus-visible {
  outline: 4px auto -webkit-focus-ring-color;
}

</style>