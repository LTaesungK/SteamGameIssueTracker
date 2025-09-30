<template>
  <main class="admin-settings-page">
    <h1>Admin Settings</h1>
    <p class="muted" v-if="!user?.isAdmin">You must be an admin to edit settings.</p>
    <div v-else class="settings-grid">
      <form @submit.prevent="save" class="panel">
        <h2>General</h2>
        <label class="field">
          <span>Site Name</span>
          <input v-model="local.siteName" maxlength="60" required />
        </label>
        <label class="field">
          <span>About Text</span>
          <textarea v-model="local.aboutText" rows="6" maxlength="5000" />
        </label>
        <label class="field">
          <span>Bar Color</span>
          <input type="color" v-model="local.barColor" />
        </label>
        <label class="field">
          <span>Bar Tint Strength</span>
          <div class="opacity-row">
            <input type="range" min="0" max="100" v-model.number="opacityPercent" />
            <span class="opacity-value">{{ opacityPercent }}%</span>
          </div>
        </label>
        <fieldset class="field heading-color-field">
          <span>Heading Text Color</span>
          <div class="heading-color-options">
            <label class="inline-option">
              <input type="radio" value="white" v-model="local.headingColor" /> <span>White</span>
            </label>
            <label class="inline-option">
              <input type="radio" value="black" v-model="local.headingColor" /> <span>Black</span>
            </label>
          </div>
        </fieldset>
        <label class="field">
          <span>Steam Game URL</span>
          <input v-model="local.steamGameUrl" type="url" placeholder="https://store.steampowered.com/app/APPID/Game_Name/" />
        </label>
        <div class="actions center-actions">
          <button class="btn primary" type="submit" :disabled="saving">{{ saving ? 'Saving…' : 'Save Settings' }}</button>
          <span v-if="savedMsg" class="saved">Saved!</span>
        </div>
      </form>

  <div class="panel upload-panel">
        <h2>Background Image</h2>
        <p class="helper">Upload an optional site-wide background image (PNG, JPG, GIF, WEBP, up to 5MB).</p>
        <div class="upload-row">
          <input ref="fileInput" type="file" accept="image/*" @change="onFileChange" />
          <button class="btn" :disabled="uploading || !file" @click="uploadBg">{{ uploading ? 'Uploading…' : 'Upload' }}</button>
        </div>
        <p v-if="uploadError" class="error">{{ uploadError }}</p>
        <div v-if="settings.backgroundImage" class="inline-remove center-inline-remove remove-bottom">
          <button class="btn small" @click="removeBackground">Remove Background</button>
        </div>
    </div>
    </div>
  </main>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import { useSettings } from '../stores/settings.js'
import { useAuth } from '../stores/auth.js'

const { settings, updateSettings, uploadBackground } = useSettings()
const { user } = useAuth()

const local = reactive({ siteName: '', aboutText: '', barColor: '#333333', steamGameUrl: '', barOpacity: 1, headingColor: 'white' })
const opacityPercent = ref(100)
watch(settings, (s)=> {
  Object.assign(local, { siteName: s.siteName, aboutText: s.aboutText, barColor: s.barColor || s.navBarColor || s.sidebarColor || '#333333', steamGameUrl: s.steamGameUrl || '', barOpacity: (typeof s.barOpacity === 'number' ? s.barOpacity : 1), headingColor: (s.headingColor === 'black' ? 'black' : 'white') })
  opacityPercent.value = Math.round(local.barOpacity * 100)
}, { immediate: true })

const saving = ref(false)
const savedMsg = ref(false)
async function save() {
  saving.value = true
  try {
  local.barOpacity = opacityPercent.value / 100
  await updateSettings({ ...local })
    savedMsg.value = true
    setTimeout(()=> savedMsg.value = false, 1800)
  } finally { saving.value = false }
}

const file = ref(null)
const fileInput = ref(null)
const uploading = ref(false)
const uploadError = ref('')

function onFileChange(e) {
  uploadError.value = ''
  file.value = e.target.files?.[0] || null
}

async function uploadBg() {
  if (!file.value) return
  uploading.value = true
  uploadError.value = ''
  try {
    const res = await uploadBackground(file.value)
    if (!res.ok) uploadError.value = 'Upload failed'
    else file.value = null
    if (fileInput.value) fileInput.value.value = ''
  } catch(e) {
    uploadError.value = e.message || 'Upload error'
  } finally {
    uploading.value = false
  }
}

async function removeBackground() {
  await updateSettings({ backgroundImage: '' })
}
</script>

<style scoped>
.admin-settings-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100%;
  padding-top: 1rem;
  position: relative;
  z-index: 1;
  width: 100%;
  box-sizing: border-box;
  gap: 2rem;
}

.admin-settings-page > h1 { margin-bottom: .25rem; }

.muted { color: #888; }
.settings-grid {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
  max-width: 520px;
  align-items: stretch;
}
.panel { background: rgba(255,255,255,0.12); padding: 1.25rem 1.5rem; border-radius: 12px; width: 100%; max-width: 520px; backdrop-filter: blur(6px); }
.panel h2 { margin-bottom: .75rem; font-size: 1.15rem; color: #e5e7eb; }
main.admin-settings-page > h1 { color: var(--heading-color, #f5f5f5); }
.heading-color-field { border: none; padding: 0; margin: 0 0 1rem; }
.heading-color-options { display: flex; gap: .75rem; }
.inline-option { display: inline-flex; align-items: center; gap: .35rem; font-size: .8rem; font-weight: 600; }
.inline-option input[type=radio] { accent-color: #646cff; cursor: pointer; }
.field { display: flex; flex-direction: column; gap: .4rem; margin-bottom: 1rem; }
.field span { font-size: .8rem; font-weight: 600; letter-spacing: .5px; text-transform: uppercase; opacity: .8; }
input, textarea { background: rgba(0,0,0,0.3); color: #eee; border: 1px solid rgba(255,255,255,0.12); padding: .6rem .7rem; border-radius: 8px; font-size: .95rem; }
input:focus, textarea:focus { outline: 2px solid #646cff; border-color: #646cff; }
.colors { display: flex; gap: 1rem; }
.colors .field { flex: 1; }
.actions { display: flex; align-items: center; gap: 1rem; }
.center-actions { justify-content: center; text-align: center; }
.center-inline-remove { display: flex; justify-content: center; }
.remove-bottom { margin-top: 1rem; }
.btn { background: #646cff; color: #fff; font-weight: 600; padding: .6rem 1rem; border-radius: 8px; border: none; cursor: pointer; font-size: .9rem; }
.btn.primary { background: #646cff; }
.btn.small { padding: .45rem .8rem; font-size: .8rem; }
.btn:disabled { opacity: .5; cursor: not-allowed; }
.saved { color: #16a34a; font-size: .85rem; font-weight: 600; }
.inline-remove { margin-bottom: .75rem; }
.error { color: #f87171; font-size: .85rem; margin-top: .5rem; }
.helper { font-size: .75rem; line-height: 1.2; opacity: .7; margin-bottom: .75rem; }
.opacity-row { display: flex; align-items: center; gap: .75rem; }
.opacity-row input[type=range] { flex: 1 1 auto; }
.opacity-value { font-size: .75rem; opacity: .8; min-width: 2.5rem; text-align: right; }
.muted-help { font-size: .65rem; opacity: .6; margin-top: -0.3rem; display: block; }
.upload-row { display: flex; align-items: center; gap: .75rem; flex-wrap: nowrap; }
.upload-row input[type=file] {
  flex: 1 1 auto;
  overflow: hidden;
  text-overflow: clip;
  white-space: nowrap;
  min-width: 0;
}
.upload-row .btn { margin-left: auto; flex-shrink: 0; }
.upload-row input[type=file]::-webkit-file-upload-button { max-width: 140px; overflow: hidden; text-overflow: clip; }
@media (max-width: 720px) { .upload-row input[type=file] { width: 100%; } }
@media (max-width: 520px) { .upload-row { flex-direction: column; align-items: stretch; } .upload-row .btn { width: 100%; } }
@media (max-width: 900px) { .settings-grid { flex-direction: column; } }
</style>
