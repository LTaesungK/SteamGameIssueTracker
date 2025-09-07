<template>
<div>
    <FormKit
    :key="formKey" 
    type="form" 
    :value="formData"
    @submit="handleSubmit">

        <FormKit 
        type="text"
        label="Issue Title"
        name="title"
        placeholder="Enter a brief title for your issue"
        validation="required|matches:/^[A-Za-z0-9 ]+$/|length:10,50"
        />

        <FormKit 
        type="select"
        label="Bug Type"
        name="bugType"
        placeholder="Select bug type"
        validation="required"
        :options="[
            { value: 'AUDIO', label: 'Audio', name: 'audio' },
            { value: 'CRASH', label: 'Crash', name: 'crash' },
            { value: 'GAMEPLAY', label: 'Gameplay', name: 'gameplay' },
            { value: 'GRAPHICAL', label: 'Graphical', name: 'graphical' },
            { value: 'PERFORMANCE', label: 'Performance', name: 'performance' },
            { value: 'OTHER', label: 'Other', name: 'other' }
        ]"    
            
        />

        <FormKit 
        type="textarea" 
        label="Steps to Recreate"
        name="description"
        placeholder="List the steps to recreate the issue in detail"
        validation="required|length:10,500"
            rows="10"
        />

    </FormKit>

</div>

</template>

<script setup>
import { ref } from 'vue'

const API = 'http://localhost:5000/api/report'
const formData = ref({
    title: '',
    bugType: '',
    description: ''
})

const formKey = ref(0)

async function handleSubmit(data) {
    try {
        const response = await fetch(API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        if (!response.ok) {
            throw new Error('Failed to submit report')
        }
        alert('Report submitted successfully!')
        formData.value = { title: '', bugType: '', description: '' }
        formKey.value++
    } catch (error) {
        alert(error.message)
    }
    // this thing sends data to backend API
}

</script>

<style lang="scss">

.formkit-input,
.formkit-textarea,
.formkit-select {
  color: white !important;
  background-color: transparent;
}

.formkit-label {
  color: white !important;
}

.formkit-outer[data-type="textarea"] .formkit-input {
  resize: none !important;
}

</style>