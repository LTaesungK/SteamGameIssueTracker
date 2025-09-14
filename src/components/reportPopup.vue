<template>
  <teleport to="body">
    <div class="popup-overlay" @click.self="$emit('close')">
      <div class="popup" :class="type">
        <h2>{{ type === 'success' ? 'Report Submitted' : 'Submission Failed' }}</h2>
        <button @click="$emit('close')">Close</button>
      </div>
    </div>
  </teleport>
</template>

<script setup>
defineProps(['type'])
</script>

<style scoped>

.popup-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,.6);
  z-index: 1000;
}

.popup {
  position: relative;
  width: 100%;
  max-width: 320px;
  background: #333;
  color: #fff;
  border-radius: 12px;
  box-shadow: 0 12px 40px rgba(0,0,0,0.45);
  padding: 2rem;
  text-align: center;
}
.popup.success { border: 2px solid #10b981; }
.popup.error { border: 2px solid #ff5252; }

button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  background-color: #646cff;
  margin-top: 1rem;
  cursor: pointer;
  transition: border-color 0.25s;
}

@media (max-width: 786px) {
  .popup { 
    max-width: 90vw; 
    padding: 1rem; 
  }
}
</style>