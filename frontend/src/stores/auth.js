
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const getSavedAuth = () => {
  const saved =
    localStorage.getItem('hams_auth') ||
    sessionStorage.getItem('hams_auth')

  try {
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const savedAuth = getSavedAuth()

  const token = ref(savedAuth?.token || null)
  const user = ref(savedAuth?.user || null)
  const role = ref(savedAuth?.role || null)

  const isAuthenticated = computed(() => !!token.value)

  const setAuth = (response, rememberMe = false) => {
    const loggedInUser =
      response.student || response.admin || response.user || null

    const userRole = response.student
      ? 'student'
      : response.admin
        ? 'admin'
        : response.user?.role || null

    token.value = response.token
    user.value = loggedInUser
    role.value = userRole

    const authData = JSON.stringify({
      token: token.value,
      user: user.value,
      role: role.value
    })

    // Clear any previous session
    localStorage.removeItem('hams_auth')
    sessionStorage.removeItem('hams_auth')

    // Save according to Remember me selection
    if (rememberMe) {
      localStorage.setItem('hams_auth', authData)
    } else {
      sessionStorage.setItem('hams_auth', authData)
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    role.value = null

    localStorage.removeItem('hams_auth')
    sessionStorage.removeItem('hams_auth')
  }

  return {
    token,
    user,
    role,
    isAuthenticated,
    setAuth,
    logout
  }
})
