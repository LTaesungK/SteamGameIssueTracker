import { ref, watch } from 'vue'

const BACKEND_URL = 'http://localhost:3000'

const loading = ref(false)
const DEFAULT_BAR = '#333333'
const settings = ref({
  siteName: 'EZReport',
  aboutText: 'Stuff about us',
  barColor: DEFAULT_BAR,
  backgroundImage: '',
  steamGameUrl: '',
  barOpacity: 1,
  headingColor: 'white'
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

function blendWith(baseRgb, tintRgb, strength) {
  const inv = 1 - strength
  return {
    r: Math.round(baseRgb.r * inv + tintRgb.r * strength),
    g: Math.round(baseRgb.g * inv + tintRgb.g * strength),
    b: Math.round(baseRgb.b * inv + tintRgb.b * strength)
  }
}

function applyToDom(s) {
  if (typeof document !== 'undefined') {
    document.title = s.siteName || 'App'
    const root = document.documentElement
  const bar = s.barColor || s.navBarColor || s.sidebarColor || DEFAULT_BAR
    const tintStrength = typeof s.barOpacity === 'number' ? Math.min(1, Math.max(0, s.barOpacity)) : 1
    const tintRgb = hexToRgb(bar)
    const baseRgb = { r: 24, g: 24, b: 26 }
    const blended = blendWith(baseRgb, tintRgb, tintStrength)
    const navRgba = `rgba(${blended.r},${blended.g},${blended.b},0.72)`
    const sideRgba = `rgba(${blended.r},${blended.g},${blended.b},0.70)`
    root.style.setProperty('--nav-bg', navRgba)
    root.style.setProperty('--sidebar-bg', sideRgba)
    root.style.setProperty('--nav-blur', '28px')
    root.style.setProperty('--sidebar-blur', '28px')
    root.style.setProperty('--nav-border', '1px solid rgba(255,255,255,0.10)')
    root.style.setProperty('--sidebar-border', '1px solid rgba(255,255,255,0.08)')
    const heading = (s.headingColor === 'black' ? '#111111' : '#f5f5f5')
    root.style.setProperty('--heading-color', heading)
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
          const headingColor = (incoming.headingColor === 'black' ? 'black' : (incoming.headingColor === 'white' ? 'white' : settings.value.headingColor || 'white'))
          settings.value = { ...settings.value, ...incoming, barColor: bar, headingColor }
          applyToDom(settings.value)
        }
      }
    } finally {
      loading.value = false
      initialized = true
    }
  }

  async function updateSettings(patch) {
    const patchWithBar = { ...settings.value, ...patch }
    if (!patchWithBar.barColor) {
      patchWithBar.barColor = patchWithBar.navBarColor || patchWithBar.sidebarColor || settings.value.barColor || DEFAULT_BAR
    }
    if (patchWithBar.headingColor !== 'black' && patchWithBar.headingColor !== 'white') {
      patchWithBar.headingColor = settings.value.headingColor || 'white'
    }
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
  const headingColor = (incoming.headingColor === 'black' ? 'black' : (incoming.headingColor === 'white' ? 'white' : settings.value.headingColor || 'white'))
  settings.value = { ...incoming, barColor: bar, headingColor }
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
