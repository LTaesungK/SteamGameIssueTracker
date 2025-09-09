<template>
    <main class="current-reports-page">
        <h1 class="centered-title">Submit Your Report</h1>
        <div class="form-container">
            <report-form v-if="!showPopup" @success="showPopupMsg('success')" @failure="showPopupMsg('error')" />
        </div>
        <ReportPopup v-if="showPopup" :type="popupType" :message="popupMsg" @close="showPopup = false" />
    </main>
</template>

<script setup>
import { ref } from 'vue'
import reportForm from '../components/reportForm.vue'
import ReportPopup from '../components/ReportPopup.vue'

const showPopup = ref(false)
const popupType = ref('success')
const popupMsg = ref('')

function showPopupMsg(type, msg) {
    popupType.value = type
    popupMsg.value = msg
    showPopup.value = true
}
</script>

<style lang="scss" scoped>
.current-reports-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    padding-top: 1rem;
    position: relative;
    z-index: 1;
}

.centered-title {
    text-align: center;
    margin-bottom: 2rem;
}

.form-container {
    display: flex;
    justify-content: center;
    width: 100%;
}

.form-container > * {
    width: 400px;
    max-width: 100%;
}

@media (max-width: 768px) {
    .form-container > * {
        width: 90%;
    }
}
</style>