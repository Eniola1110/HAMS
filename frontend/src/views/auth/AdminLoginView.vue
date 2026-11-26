
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import api from '../../services/api'

const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)
const loading = ref(false)
const errorMessage = ref('')

const handleAdminLogin = async () => {
  errorMessage.value = ''

  if (!username.value || !password.value) {
    errorMessage.value = 'Please enter your username and password.'
    return
  }

  loading.value = true

  try {
    const response = await api.post('/auth/admin-login', {
      username: username.value,
      password: password.value
    })

    console.log('Admin login response:', response.data)

    // Save admin authentication details
    authStore.setAuth(response.data, rememberMe.value)

    if (authStore.role !== 'admin') {
      authStore.logout()
      errorMessage.value =
        'The server did not return a valid administrator account.'
      return
    }

    // Redirect to admin dashboard
    router.push('/admin/dashboard')

  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      'Unable to log in. Please check your details and try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="admin-login-page">
    <div class="login-heading">
      <div class="admin-icon">
        <i class="fas fa-user-shield"></i>
      </div>

      <h2>Administrator Login</h2>
      <p>Sign in to manage hostel allocation activities.</p>
    </div>

    <form @submit.prevent="handleAdminLogin">
      <div v-if="errorMessage" class="alert alert-danger">
        {{ errorMessage }}
      </div>

      <div class="mb-3">
        <label for="username" class="form-label">
          Username
        </label>

        <input
          id="username"
          v-model.trim="username"
          type="text"
          class="form-control"
          placeholder="Enter your username"
          autocomplete="username"
          required
        />
      </div>

      <div class="mb-3">
        <label for="password" class="form-label">
          Password
        </label>

        <div class="password-field">
          <input
            id="password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            class="form-control"
            placeholder="Enter your password"
            autocomplete="current-password"
            required
          />

          <button
            type="button"
            class="password-toggle"
            @click="showPassword = !showPassword"
            :aria-label="showPassword ? 'Hide password' : 'Show password'"
          >
            <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
          </button>
        </div>

       <div class="remember-me">
       <label for="adminRememberMe">
        <input
         id="adminRememberMe"
         v-model="rememberMe"
         type="checkbox"
         />
       <span>Remember me</span>
       </label>
      </div>
      </div>

      <button
        type="submit"
        class="btn btn-primary w-100 admin-submit"
        :disabled="loading"
      >
        <span
          v-if="loading"
          class="spinner-border spinner-border-sm me-2"
        ></span>

        {{ loading ? 'Signing in...' : 'Sign In' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.admin-login-page {
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
}

.login-heading {
  text-align: center;
  margin-bottom: 30px;
}

.admin-icon {
  width: 62px;
  height: 62px;
  border-radius: 16px;
  background: var(--secondary-light);
  color: var(--secondary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 25px;
  margin: 0 auto 18px;
}

.login-heading h2 {
  color: var(--primary-color);
  font-size: 25px;
  font-weight: 700;
  margin-bottom: 8px;
}

.login-heading p {
  color: var(--text-secondary);
  font-size: 14px;
}

.password-field {
  position: relative;
}

.password-field input {
  padding-right: 45px;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: var(--text-secondary);
}

.remember-me {
  margin-top: 5px;
  margin-bottom: 20px;
}

.remember-me label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
}

.remember-me input {
  width: 16px;
  height: 16px;
  accent-color: var(--secondary-color);
  cursor: pointer;
}

.admin-submit {
  padding: 11px;
  margin-top: 10px;
}

.login-footer {
  text-align: center;
  margin-top: 25px;
  color: var(--secondary-color);
}

.login-footer a {
  color: var(--secondary-color);
  font-weight: 600;
}
</style>
