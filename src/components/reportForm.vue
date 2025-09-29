<template>
<div class="centered-form">
  <h2 class="centered-title">Submit Your Report</h2>
    <FormKit
      :key="formKey"
      type="form"
      :value="formData"
      @submit="handleSubmit"
      @input="onInput"
      :disabled="!isLoggedIn"
    >
        <FormKit 
          type="text"
          label="Issue Title"
          name="title"
          placeholder="Enter a brief title..."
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
          placeholder="List the steps to recreate the issue in detail..."
          validation="required|length:1,500"
          rows="10"
        />

        <template v-if="!isLoggedIn">
              <div class="login-warning" role="alert">
                <h2 class="login-required-heading">You must be logged in to submit a report.</h2>
              </div>
        </template>

        <div v-if="isLoggedIn" class="form-actions">
          <button
            type="submit"
            class="btn steam"
            :disabled="!fieldsValid"
            :aria-disabled="!fieldsValid"
          >
            <span class="text">Submit Report</span>
          </button>
        </div>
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

// Track basic validity of fields locally so the submit button can be disabled
const fieldsValid = ref(false)

function validateFields(data) {
  if (!data) return false
  const titleOk = typeof data.title === 'string' && data.title.trim().length >= 10 && data.title.trim().length <= 50
  const bugOk = typeof data.bugType === 'string' && data.bugType.trim().length > 0
  const descOk = typeof data.description === 'string' && data.description.trim().length >= 1 && data.description.trim().length <= 500
  return titleOk && bugOk && descOk
}

function onInput(value) {
  fieldsValid.value = validateFields(value)
}

async function handleSubmit(data) {
  try {
    const profile = user.value?.profile || {}
    const payload = {
      ...data,
      id: user.value?.steamId || '',
      displayName: profile.displayName || '',
      date: new Date().toISOString()
    }
    const response = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    })
    if (!response.ok) {
      throw new Error('Failed to submit report!')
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
  color: var(--heading-color,#f5f5f5);
  font-weight: 800;
  font-size: 2rem;
  width: 100%;
  display: block;
}

.centered-form {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0rem 0rem;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
}

.centered-form .formkit-form {
  width: 480px;
  
}

.centered-form .formkit-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.centered-form .formkit-form {
  position: relative;
}

.centered-form .formkit-form > .formkit-messages,
.centered-form .formkit-form .formkit-messages,
.centered-form > .formkit-messages {
  min-height: 1.5rem;
  margin-bottom: 0rem;
  display: flex;
  align-items: center;
  justify-content: left;
  color: #ff5252;
  font-size: 0.95rem;
}

.formkit-input,
.formkit-textarea,
.formkit-select {
  width: 100%;
  min-width: 0;
  font-size: 1rem;
  padding: 0.75rem 1rem;
  box-sizing: border-box;
  line-height: 1.3;
}

.centered-form .formkit-form .formkit-outer {
  width: 80%;
  max-width: 420px;
  margin-left: auto;
  margin-right: auto;
}
.formkit-outer {
  padding-bottom: 0rem !important;
}

.formkit-outer .formkit-messages,
.formkit-outer .formkit-message-list,
.formkit-outer .formkit-message {
  position: static !important;
  left: 1rem !important;
  right: 1rem !important;
  bottom: 0rem !important;
  max-height: 4rem !important;
  color: #f64c4c !important;
  font-size: 0.9rem !important;
  line-height: 1.25rem !important;
  overflow: visible !important;
  white-space: normal !important;
  text-overflow: clip !important;
  text-align: left !important;
  padding-top: 0rem !important;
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
  color: #ffffff !important;
  background-color: rgb(50, 50, 50);
}

.formkit-input,
.formkit-select {
  min-height: 2.4rem;
}

.formkit-textarea {
  min-height: 12rem;
}

.formkit-outer[data-type="select"] .formkit-input option {
  color: #ffffff;
  background: #232323;
}
.centered-title {
  text-align: center;
  margin: 0 0 1.5rem 0;
  color: var(--heading-color,#f5f5f5) !important;
  font-weight: 800;
  font-size: 1.75rem;
}
.login-required-heading { color: var(--heading-color,#f5f5f5); }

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
  .centered-form .formkit-form {
    max-width: 130%;
  }
}

.form-actions { width: 80%; max-width: 420px; margin-top: 0rem; display:flex; justify-content:center; }

.formkit-form .formkit-actions,
.formkit-form .formkit-submit {
  display: none !important;
}

.btn { padding: .6rem 1rem; border-radius: .6rem; border: none; cursor: pointer; font-weight: 700; }

.form-actions .btn { padding: 0.9rem 1.4rem; border-radius: .8rem; font-weight: 800; font-size: 1.05rem; min-width: 220px; }
.btn .text { text-decoration: none; text-decoration-skip-ink: none; }
.btn.steam { background: #646cff; color: #e5e7eb; box-shadow: none; }
.btn.steam:hover,
.btn.steam:focus,
.btn.steam:focus-visible {
  box-shadow: 0 18px 60px rgba(100,108,255,0.60), 0 10px 30px rgba(100,108,255,0.40), 0 4px 12px rgba(100,108,255,0.22) inset;
}
.btn.steam:active { box-shadow: 0 12px 40px rgba(100,108,255,0.50), 0 6px 18px rgba(100,108,255,0.34) inset; }
.btn { transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease, transform 90ms ease, box-shadow 240ms ease; }

.btn:disabled,
.btn[aria-disabled="true"] {
  background: #4a4a4a !important;
  color: #cfcfcf !important;
  cursor: not-allowed;
  box-shadow: none !important;
  opacity: 0.9;
  transform: none !important;
}

</style>