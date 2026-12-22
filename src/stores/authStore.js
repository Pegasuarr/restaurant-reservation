import { ref, computed } from 'vue'

const AUTH_STORAGE_KEY = 'olive_ember_staff_user_v1'

function loadStaffUser() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const currentUser = ref(loadStaffUser())

export function useAuthStore() {
  const isAuthenticated = computed(() => Boolean(currentUser.value))

  function login({ email, name, role }) {
    const user = {
      email: email.trim(),
      name: (name || email.split('@')[0] || 'Staff Member').trim(),
      role: role || 'Floor Manager',
      loggedInAt: new Date().toISOString(),
    }
    currentUser.value = user
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
    return user
  }

  function logout() {
    currentUser.value = null
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }

  return {
    currentUser,
    isAuthenticated,
    login,
    logout,
  }
}
