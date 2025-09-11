<template>
    <main class="current-reports-page">
        <h1 class="centered-title">Submit Your Report</h1>
        <div class="form-container">
            <report-form v-if="!showPopup" @success="showPopupMsg('success')" @failure="showPopupMsg('error')" />
        </div>
        <reportPopup v-if="showPopup" :type="popupType" @close="showPopup = false" />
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
        width: 74%;
        padding-left: 1.7rem;

    }
    .centered-title {
        font-size: 1.5rem;
        margin: 1rem;
    }
}


</style>