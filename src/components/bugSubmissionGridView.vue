<template>

    <main class="grid-view">
          <h1>Home</h1>
          <p>All Incoming Bug Reports</p>
          <div class="submissions-columns">
          <div class="column">
            <div
              v-for="submission in column1"
              :key="submission.id"
              class="submission-card"
              >
              <h2>{{ submission.title }}</h2>
              <span class="tag">{{ submission.tag }}</span>
              <p>{{ submission.body }}</p>
            </div>
          </div>
  
          <div class="column">
            <div
              v-for="submission in column2"
              :key="submission.id"
              class="submission-card"
              >
              <h2>{{ submission.title }}</h2>
              <span class="tag">{{ submission.tag }}</span>
              <p>{{ submission.body }}</p>
            </div>
          </div>
  
          <div class="column">
            <div
              v-for="submission in column3"
              :key="submission.id"
              class="submission-card"
              >
              <h2>{{ submission.title }}</h2>
              <span class="tag">{{ submission.tag }}</span>
              <p>{{ submission.body }}</p>
            </div>
          </div>
        </div>
    </main>
    
  </template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  submissions: { type: Array, required: true }
})

// i know deep in my heart there is a better way to do this
const column1 = computed(() => props.submissions.filter((_, index) => index % 3 === 0))
const column2 = computed(() => props.submissions.filter((_, index) => index % 3 === 1))
const column3 = computed(() => props.submissions.filter((_, index) => index % 3 === 2))
</script>

<style lang="scss" scoped>

.grid-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  background-color: #242424;
  color: #e0e0e0;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
  }

  .submissions-columns {
  display: flex;
  gap: 1.5rem;
  width: 100%;
  max-width: 1200px;
  padding: 2rem;
  border: 1px solid #bbbbbb; 
  border-radius: 12px;
}

  .column {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .submission-card {
    background-color: #333;
    border-radius: 8px;
    padding: 1.5rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
    text-align: center;
    min-width: 350px;
    max-width: 350px;
    margin: 0 auto;

    h2 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }

    .tag {
      display: inline-block;
      margin-bottom: 1rem;
      padding: 0.3rem 0.6rem;
      border-radius: 4px;
      background-color: #646cff;
      color: #fff;
      font-size: 0.9rem;
      font-weight: bold;
      text-transform: uppercase;
    }

    p {
      font-size: 1rem;
      color: #ccc;
      word-wrap: break-word;
    }
  }
}

</style>