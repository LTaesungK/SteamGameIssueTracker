<template>
<div class="centered-form">
  <h2 class="centered-title">Submit Your Report</h2>
    <FormKit
      :key="formKey"
      type="form"
      :value="formData"
      @submit="handleSubmit"
      :disabled="!isLoggedIn"
    >
        <FormKit 
          type="text"
          label="Issue Title"
          name="title"
          placeholder="Enter a brief title"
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
          validation="required|length:1,500"
          rows="10"
        />

        <template v-if="!isLoggedIn">
              <div class="login-warning" role="alert">
                <h2>You must be logged in to submit a report.</h2>
              </div>
        </template>
    </FormKit>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuth } from '../stores/auth.js'

const { user } = useAuth()
const isLoggedIn = computed(() => !!user.value)


const API = 'http://localhost:3000/api/report'

const formData = ref({
  title: '',
  bugType: '',
  description: ''
})

const formKey = ref(0)
const emit = defineEmits(['success', 'failure'])

async function handleSubmit(data) {
  try {
    const profile = user.value?.profile || {}
    const payload = {
      ...data,
      id: user.value?.steamId || '',
      displayName: profile.displayName || '',
      date: new Date().toISOString().slice(0, 10)
    }
    const response = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    })
    if (!response.ok) {
      throw new Error('Failed to submit report')
    }
    formData.value = { title: '', bugType: '', description: '' }
    formKey.value++
    emit('success')
  } catch (error) {
    emit('failure')
  }
}
</script>

<style lang="scss">
.centered-title {
  text-align: center;
  margin-bottom: 2rem;
  color: #e5e7eb;
  font-weight: 800;
  font-size: 2rem;
  width: 100%;
  display: block;
}
.centered-form {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  padding: 2rem 1rem;
  box-sizing: border-box;
  flex-direction: column;
}

.centered-form .formkit-form {
  width: 480px;
  max-width: 90vw;
}

.centered-form .formkit-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: center;
}

.centered-form .formkit-form {
  position: relative;
}

.centered-form .formkit-form > .formkit-messages,
.centered-form .formkit-form .formkit-messages,
.centered-form > .formkit-messages {
  min-height: 1.5rem;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffb4b4;
  font-size: 0.95rem;
}

.formkit-input,
.formkit-textarea,
.formkit-select {
  width: 100%;
  min-width: 0;
  font-size: 1.1rem;
  padding: 0.75rem 1rem;
  box-sizing: border-box;
}

.centered-form .formkit-form .formkit-outer {
  width: 80%;
  max-width: 420px;
  margin-left: auto;
  margin-right: auto;
}
.formkit-outer {
  position: relative;
  padding-bottom: 2.4rem !important;
}

.formkit-outer .formkit-messages,
.formkit-outer .formkit-message-list,
.formkit-outer .formkit-message {
  position: absolute !important;
  left: 1rem !important;
  right: 1rem !important;
  bottom: 0.25rem !important;
  max-height: 4rem !important;
  color: #ffb4b4 !important;
  font-size: 0.9rem !important;
  line-height: 1.25rem !important;
  overflow: visible !important;
  white-space: normal !important;
  text-overflow: clip !important;
  text-align: left !important;
  padding-top: 0 !important;
}

.formkit-outer .formkit-message {
  position: relative;
  opacity: 1;
}
.login-warning {
  color: #ff5252;
  margin-top: 1rem;
  text-align: center;
  font-weight: bold;
}

.formkit-input,
.formkit-textarea,
.formkit-select {
  color: white !important;
  background-color: transparent;
}

.formkit-input,
.formkit-select {
  min-height: 2.4rem;
}

.formkit-textarea {
  min-height: 12rem;
}

.centered-title {
  text-align: center;
  margin: 0 0 1.5rem 0;
  color: #e5e7eb;
  font-weight: 800;
  font-size: 1.75rem;
}

.formkit-label {
  color: white !important;
}

.formkit-outer[data-type="textarea"] .formkit-input {
  resize: none !important;
}

@media (max-width: 768px) {
  .login-warning {
    font-size: 0.7rem;
    margin-bottom: 1rem;
  }
}

</style>