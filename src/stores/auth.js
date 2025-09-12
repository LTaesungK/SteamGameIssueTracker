import { ref } from 'vue'

const user = ref(null)

export function useAuth() {
  function setLogin(steamId, profile, isAdmin = false) {
    user.value = { steamId, profile, isAdmin }
  }
  function logout() {
    user.value = null
  }
  return { user, setLogin, logout }
}