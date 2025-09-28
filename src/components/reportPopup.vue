<template>
  <teleport to="body">
    <div class="popup-overlay" @click.self="$emit('close')">
      <div class="popup" :class="type">
        <h2>{{ type === 'success' ? 'Report Submitted!' : 'Submission Failed!' }}</h2>
        <button class="btn outline" @click="goHome">Back to Home</button>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { useRouter } from 'vue-router'
const props = defineProps(['type'])
const router = useRouter()
const emit = defineEmits(['close'])

function goHome() {
  emit('close')
  router.push('/')
}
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
  font-size: 25px;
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

.btn {
  padding: .5rem .9rem;
  border-radius: .6rem;
  border: none;
  cursor: pointer;
  font-weight: 700;
  font-family: inherit;
}
.btn.outline {
  font-size: 18px;
  background: transparent;
  border: 1px solid #646cff;
  color: #e5e7eb;
}
.btn.outline:hover,
.btn.outline:focus,
.btn.outline:focus-visible {
  background: #646cff;
  color: #e5e7eb;
  border-color: transparent;
}
.btn.outline:active {
  transform: translateY(1px);
}
.btn + * { margin-top: 1rem; }

@media (max-width: 786px) {
  .popup { 
    max-width: 320px; 
    padding: 1rem; 
  }
}
</style>