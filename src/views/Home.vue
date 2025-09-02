<template>
  <main class="p-6">
    <h1 class="text-2xl font-bold mb-4">Bug Reports</h1>

    <div class="mb-4 flex gap-2">
      <button class="px-3 py-2 bg-gray-800 text-white rounded" @click="loadBugs">Refresh</button>
      <button class="px-3 py-2 bg-green-600 text-white rounded" @click="addSample">Add sample bug</button>
    </div>

    <p v-if="loading">Loading…</p>
    <p v-if="error" class="text-red-600">{{ error }}</p>

    <ul class="list-disc pl-5" v-if="bugs.length">
      <li v-for="b in bugs" :key="b.id">
        <strong>#{{ b.id }}</strong> — {{ b.title }} ({{ b.severity }})
      </li>
    </ul>
    <p v-else>No bugs yet.</p>
  </main>


</template>

<script setup>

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

</script>


<style lang="scss" scoped>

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