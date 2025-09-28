<template>
    <main class="current-reports-page center-viewport-absolute center-viewport--column">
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
    position: relative;
    z-index: 1;
}

.form-container {
    display: flex;
    justify-content: center;
    width: auto;
}

.form-container > * {
    width: 480px;
    max-width: 90vw;
}

@media (max-width: 768px) {
    .form-container > * {
        width: 80%;
        padding-left: 0;
        padding-right: 0;
    }
}


</style>
