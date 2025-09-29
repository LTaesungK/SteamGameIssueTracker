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
          <span>Bar Color (Nav + Sidebar)</span>
          <input type="color" v-model="local.barColor" />
        </label>
        <label class="field">
          <span>Bar Transparency</span>
          <div class="opacity-row">
            <input type="range" min="0" max="100" v-model.number="opacityPercent" />
            <span class="opacity-value">{{ opacityPercent }}%</span>
          </div>
          <small class="muted-help">Affects nav & sidebar background only (buttons keep solid styling).</small>
        </label>
        <label class="field">
          <span>Steam Game URL</span>
          <input v-model="local.steamGameUrl" type="url" placeholder="https://store.steampowered.com/app/APPID/Game_Name/" />
        </label>
        <div class="actions">
          <button class="btn primary" type="submit" :disabled="saving">{{ saving ? 'Saving…' : 'Save Settings' }}</button>
          <span v-if="savedMsg" class="saved">Saved!</span>
        </div>
      </form>

  <div class="panel upload-panel">
        <h2>Background Image</h2>
        <p class="helper">Upload an optional site-wide background image (PNG, JPG, GIF, WEBP, up to 5MB). Leave blank to keep current.</p>
        <div v-if="settings.backgroundImage" class="inline-remove">
          <button class="btn small" @click="removeBackground">Remove Background</button>
        </div>
        <div class="upload-row">
          <input ref="fileInput" type="file" accept="image/*" @change="onFileChange" />
          <button class="btn" :disabled="uploading || !file" @click="uploadBg">{{ uploading ? 'Uploading…' : 'Upload' }}</button>
        </div>
        <p v-if="uploadError" class="error">{{ uploadError }}</p>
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

const local = reactive({ siteName: '', aboutText: '', barColor: '#333333', steamGameUrl: '', barOpacity: 1 })
const opacityPercent = ref(100)
watch(settings, (s)=> {
  Object.assign(local, { siteName: s.siteName, aboutText: s.aboutText, barColor: s.barColor || s.navBarColor || s.sidebarColor || '#333333', steamGameUrl: s.steamGameUrl || '', barOpacity: (typeof s.barOpacity === 'number' ? s.barOpacity : 1) })
  opacityPercent.value = Math.round(local.barOpacity * 100)
}, { immediate: true })

const saving = ref(false)
const savedMsg = ref(false)
async function save() {
  saving.value = true
  try {
  // sync barOpacity from slider percent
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
/* Page centering similar to about-page */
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
.panel { background: rgba(255,255,255,0.04); padding: 1.25rem 1.5rem; border-radius: 12px; width: 100%; max-width: 520px; backdrop-filter: blur(4px); }
.panel h2 { margin-bottom: .75rem; font-size: 1.15rem; }
.field { display: flex; flex-direction: column; gap: .4rem; margin-bottom: 1rem; }
.field span { font-size: .8rem; font-weight: 600; letter-spacing: .5px; text-transform: uppercase; opacity: .8; }
input, textarea { background: rgba(0,0,0,0.3); color: #eee; border: 1px solid rgba(255,255,255,0.12); padding: .6rem .7rem; border-radius: 8px; font-size: .95rem; }
input:focus, textarea:focus { outline: 2px solid #646cff; border-color: #646cff; }
.colors { display: flex; gap: 1rem; }
.colors .field { flex: 1; }
.actions { display: flex; align-items: center; gap: 1rem; }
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
/* Wrap input so we can crop long filenames */
.upload-row input[type=file] {
  flex: 1 1 auto;
  overflow: hidden; /* hide overflow */
  text-overflow: clip; /* cut off instead of showing ellipsis */
  white-space: nowrap;
  min-width: 0;
}
/* Push button to the far right */
.upload-row .btn { margin-left: auto; flex-shrink: 0; }
/* Reduce button width but also clip rather than ellipsis */
.upload-row input[type=file]::-webkit-file-upload-button { max-width: 140px; overflow: hidden; text-overflow: clip; }
@media (max-width: 720px) { .upload-row input[type=file] { width: 100%; } }
@media (max-width: 520px) { .upload-row { flex-direction: column; align-items: stretch; } .upload-row .btn { width: 100%; } }
@media (max-width: 900px) { .settings-grid { flex-direction: column; } }
</style>
