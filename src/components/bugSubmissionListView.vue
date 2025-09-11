<template>
    <main class="list-view">
      <div class="report-list">
        <div
          v-for="submission in submissions"
          :key="submission.id"
          class="report-row"
        >
          <h2>{{ submission.title }}</h2>
          <span class="tag">{{ submission.tag }}</span>
        </div>
      </div>
    </main>
  </template>
  
  <script setup>
  const props = defineProps({
    submissions: { type: Array, required: true },
  });
  </script>
  
  <style lang="scss" scoped>
  .list-view {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    padding: 2rem;
    background-color: #242424;
    color: #e0e0e0;
  
    .report-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      width: 100%;
      max-width: 800px;
      align-items: center;
      border-radius: 12px;
    }
  
    .report-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #333;
      padding: 1rem 1.5rem;
      min-width: 1100px;
      border: 1px solid #bbbbbb;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  
      h2 {
        font-size: 1.2rem;
        margin: 0;
      }
  
      .tag {
        display: inline-block;
        padding: 0.3rem 0.6rem;
        border-radius: 4px;
        background-color: #646cff;
        color: #fff;
        font-size: 0.85rem;
        font-weight: bold;
        text-transform: uppercase;
      }
    }
  }
  </style>
  