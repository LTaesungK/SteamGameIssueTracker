import { ref, watch } from 'vue'

const BACKEND_URL = 'http://localhost:3000'

const loading = ref(false)
const DEFAULT_BAR = '#333333'
const settings = ref({
  siteName: 'EZReport',
  aboutText: 'Stuff about us',
  // legacy keys navBarColor / sidebarColor may still arrive from backend: map to barColor
  barColor: DEFAULT_BAR,
  backgroundImage: '',
  steamGameUrl: ''
  ,barOpacity: 1
})

function resolveBg(url) {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  if (url.startsWith('/uploads/')) return BACKEND_URL + url
  return url
}

function hexToRgb(hex) {
  if (!hex) return { r:51,g:51,b:51 };
  let c = hex.replace('#','');
  if (c.length === 3) c = c.split('').map(ch => ch+ch).join('');
  if (c.length < 6) return { r:51,g:51,b:51 };
  const num = parseInt(c.slice(0,6),16);
  return { r:(num>>16)&255, g:(num>>8)&255, b:num&255 };
}

function applyToDom(s) {
  if (typeof document !== 'undefined') {
    document.title = s.siteName || 'App'
    const root = document.documentElement
  const bar = s.barColor || s.navBarColor || s.sidebarColor || DEFAULT_BAR
    const opacity = typeof s.barOpacity === 'number' ? Math.min(1, Math.max(0, s.barOpacity)) : 1
    const { r,g,b } = hexToRgb(bar)
    const rgba = `rgba(${r},${g},${b},${opacity})`
  root.style.setProperty('--nav-bg', rgba)
  root.style.setProperty('--sidebar-bg', rgba)
    const bg = resolveBg(s.backgroundImage)
    if (bg) {
      root.style.setProperty('--app-bg-image', `url(${bg})`)
    } else {
      root.style.removeProperty('--app-bg-image')
    }
  }
}

watch(settings, (val) => applyToDom(val), { deep: true })

let initialized = false

export function useSettings() {
  async function fetchSettings() {
    loading.value = true
    try {
      const res = await fetch(BACKEND_URL + '/api/settings', { credentials: 'include' })
      if (res.ok) {
        const data = await res.json()
        if (data.settings) {
          const incoming = data.settings
          const bar = incoming.barColor || incoming.navBarColor || incoming.sidebarColor || settings.value.barColor || DEFAULT_BAR
          settings.value = { ...settings.value, ...incoming, barColor: bar }
          applyToDom(settings.value)
        }
      }
    } finally {
      loading.value = false
      initialized = true
    }
  }

  async function updateSettings(patch) {
    // coerce any legacy keys to unified barColor before sending
    const patchWithBar = { ...settings.value, ...patch }
    if (!patchWithBar.barColor) {
      patchWithBar.barColor = patchWithBar.navBarColor || patchWithBar.sidebarColor || settings.value.barColor || DEFAULT_BAR
    }
    // remove legacy keys in outgoing to simplify (backend still ignores extras)
    delete patchWithBar.navBarColor
    delete patchWithBar.sidebarColor
    const res = await fetch(BACKEND_URL + '/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patchWithBar),
      credentials: 'include'
    })
    if (res.ok) {
      const data = await res.json()
      if (data.settings) {
  const incoming = data.settings
  const bar = incoming.barColor || incoming.navBarColor || incoming.sidebarColor || settings.value.barColor || DEFAULT_BAR
  settings.value = { ...incoming, barColor: bar }
        applyToDom(settings.value)
      }
      return { ok: true }
    } else {
      return { ok: false }
    }
  }

  async function uploadBackground(file) {
    const form = new FormData()
    form.append('background', file)
    const res = await fetch(BACKEND_URL + '/api/settings/background', {
      method: 'POST',
      body: form,
      credentials: 'include'
    })
    if (res.ok) {
      const data = await res.json()
      if (data.settings) {
        settings.value = data.settings
        applyToDom(settings.value)
      }
      return { ok: true }
    }
    return { ok: false }
  }
  async function clearBackground() {
    return updateSettings({ backgroundImage: '' })
  }

  if (!initialized) fetchSettings().catch(()=>{})
  return { settings, loading, fetchSettings, updateSettings, uploadBackground, clearBackground }
}
