<template>
    <main class="current-reports-page center-viewport-absolute center-viewport--column">
        <div class="submit-panel">
          <div class="form-container">
              <report-form v-if="!showPopup" @success="showPopupMsg('success')" @failure="showPopupMsg('error')" />
          </div>
          <reportPopup v-if="showPopup" :type="popupType" @close="showPopup = false" />
        </div>
    </main>
</template>

<script setup>
import { ref } from 'vue'
import reportForm from '../components/reportForm.vue'
import reportPopup from '../components/reportPopup.vue'

const showPopup = ref(false)
const popupType = ref('success')

function showPopupMsg(type) {
    popupType.value = type
    showPopup.value = true
}
</script>

<style lang="scss" scoped>
.current-reports-page {
    position: relative;
    z-index: 1;
}

.submit-panel {
    background: rgba(255,255,255,0.12);
    backdrop-filter: blur(4px);
    padding: 1.75rem 2rem 2rem;
    border-radius: 14px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;
    max-width: 720px;
    pointer-events: auto !important;
}

.form-container {
    display: flex;
    justify-content: center;
    width: 100%;
}

.form-container > * {
    width: 520px;
    max-width: 100%;
}

@media (max-width: 768px) {
    .submit-panel { padding: 1.25rem 1.25rem 1.5rem; max-width: 95vw; }
    .form-container > * { width: 100%; }
}


</style>
