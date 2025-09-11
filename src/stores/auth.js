import { ref } from 'vue'

const user = ref(null)

export function useAuth() {
  function setLogin(steamId, profile) {
    user.value = { steamId, profile }
  }
  function logout() {
    user.value = null
  }
  return { user, setLogin, logout }
}