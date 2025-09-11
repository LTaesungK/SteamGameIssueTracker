
<template>
  <div class="popup" :class="type">
    <h2>{{ type === 'success' ? 'Report Submitted' : 'Submission Failed' }}</h2>
    <button @click="$emit('close')">Close</button>
  </div>
</template>

<script setup>
defineProps(['type'])
</script>

<style scoped>
.popup {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  max-width: 300px;
  background: #333;
  color: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  padding: 2rem;
  text-align: center;
  z-index: 9999;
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

@media(max-width: 786px) {
  .popup {
    width: 50%;
    padding: 1rem;
    
}
}
</style>