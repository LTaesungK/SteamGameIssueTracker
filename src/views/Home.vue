<template>

  <main class="home-page">
        <h1>Report Dashboard</h1>
        <p>View all Incoming Bug Reports</p>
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


import { ref } from 'vue'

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

const column1 = ref(submissions.value.filter((_, index) => index % 3 === 0))
const column2 = ref(submissions.value.filter((_, index) => index % 3 === 1))
const column3 = ref(submissions.value.filter((_, index) => index % 3 === 2))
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

// old stuff, rededunant but keeping for now for upcoming buttons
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