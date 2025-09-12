<template>
<div>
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
          <div class="login-warning">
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

// Point to the Node server (server.js) on port 3000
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
      credentials: 'include', // send cookies to server.js if needed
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