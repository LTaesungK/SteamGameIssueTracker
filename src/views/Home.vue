<template>
  <main class="home-page">
    <BugSubmissionGridView :submissions="submissions" />
  </main>
</template>
<script setup>


import { ref } from 'vue'
import BugSubmissionGridView from '../components/bugSubmissionGridView.vue'

// just fake stuff to visualise the layout will overhault when backend stuff done
const submissions = ref([
  { id: 1, title: "Title Test", tag: "Audio", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 2, title: "Title Test", tag: "Crash", body: "Very Real Text Very Real Text" },
  { id: 3, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text" },
  { id: 4, title: "Title Test", tag: "Audio", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 5, title: "Title Test", tag: "Crash", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 6, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 7, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 8, title: "Title Test", tag: "Audio", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 9, title: "Title Test", tag: "Crash", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 10, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 11, title: "Title Test", tag: "Audio", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 12, title: "Title Test", tag: "Crash", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 13, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 14, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 15, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 16, title: "Title Test", tag: "Audio", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
])

</script>


<style lang="scss" scoped>

.home-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  background-color: #242424;
  color: #e0e0e0;
}
</style>