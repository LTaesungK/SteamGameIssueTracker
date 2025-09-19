import { ref } from 'vue'

const user = ref(null)
const viewAsUser = ref(false)

export function useAuth() {
  function setLogin(steamId, profile, isAdmin = false) {
    user.value = { steamId, profile, isAdmin }
  }
  function enableViewAsUser() {
    viewAsUser.value = true
  }
  function disableViewAsUser() {
    viewAsUser.value = false
  }
  function toggleViewAsUser() {
    viewAsUser.value = !viewAsUser.value
  }
  function logout() {
    user.value = null
    viewAsUser.value = false
  }
  return { user, setLogin, logout, viewAsUser, enableViewAsUser, disableViewAsUser, toggleViewAsUser }
}