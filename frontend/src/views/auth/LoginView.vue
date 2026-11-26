<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import api from '../../services/api'

const router = useRouter()
const authStore = useAuthStore()

const matricNumber = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)
const loading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  errorMessage.value = ''

  if (!matricNumber.value || !password.value) {
    errorMessage.value =
      'Please enter your matriculation number and password.'
    return
  }

  loading.value = true

  try {
    const response = await api.post('/auth/login', {
      matric_no: matricNumber.value,
      password: password.value
    })

    // Save login information in Pinia
    authStore.setAuth(response.data, rememberMe.value)

    console.log('Authenticated user:', authStore.user)
    console.log('User role:', authStore.role)

    // Redirect based on user role
    if (authStore.role === 'student') {
      router.push('/student/dashboard')
    } else if (authStore.role === 'admin') {
      router.push('/admin/dashboard')
    } else {
      errorMessage.value = 'Unable to identify your account role.'
      authStore.logout()
    }

  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      'Unable to login. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">

    <!-- Welcome heading -->
    <div class="login-heading">
      <span class="welcome-label">WELCOME BACK</span>

      <h2>Sign in to HAMS</h2>

      <p>
        Enter your credentials to access your account.
      </p>
    </div>

    <!-- Login Form -->
    <form @submit.prevent="handleLogin">

      <!-- Matriculation Number -->
      <div class="mb-4">
        <label class="form-label">Matriculation Number</label>

        <input
          type="text"
          class="form-control login-input"
          placeholder="Enter your matriculation number"
          v-model="matricNumber"
          autocomplete="username"
        />
      </div>

      <!-- Password -->
      <div class="mb-3">
        <label class="form-label">Password</label>

        <div class="password-wrapper">
          <input
            :type="showPassword ? 'text' : 'password'"
            class="form-control login-input"
            placeholder="Enter your password"
            v-model="password"
            autocomplete="current-password"
          />

          <button
            type="button"
            class="password-toggle"
            @click="showPassword = !showPassword"
          >
            {{ showPassword ? 'Hide' : 'Show' }}
          </button>
        </div>
      </div>

      <!-- Remember Me -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div class="form-check">
          <input
            type="checkbox"
            class="form-check-input"
            id="rememberMe"
            v-model="rememberMe"
          />

          <label class="form-check-label" for="rememberMe">
            Remember me
          </label>
        </div>
      </div>

      <!-- Error Message -->
      <div
        v-if="errorMessage"
        class="alert alert-danger"
        role="alert"
      >
        {{ errorMessage }}
      </div>

      <!-- Login Button -->
      <button
        type="submit"
        class="btn btn-primary login-button w-100"
        :disabled="loading"
      >
        {{ loading ? 'Signing in...' : 'Sign In' }}
      </button>

    </form>

    <!-- Registration Link -->
    <div class="register-link">
      <p>
        Don't have an account?
        <RouterLink to="/register">
          Create an account
        </RouterLink>
      </p>
    </div>

    <div class="login-footer">
      Hostel Allocation Management System
    </div>

  </div>
</template>

<style scoped>
.login-page {
  width: 100%;
}

.login-heading {
  margin-bottom: 35px;
}

.welcome-label {
  color: var(--secondary-color);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
}

.login-heading h2 {
  color: var(--primary-color);
  font-size: 30px;
  font-weight: 700;
  margin: 12px 0;
}

.login-heading p {
  color: var(--text-secondary);
  font-size: 14px;
}

.login-page .form-label {
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 9px;
}

.login-input {
  height: 48px;
  padding: 12px 14px;
}

.password-wrapper {
  position: relative;
}

.password-wrapper input {
  padding-right: 65px;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: none;
  color: var(--secondary-color);
  font-weight: 600;
  font-size: 12px;
}

.form-check-label {
  color: var(--text-secondary);
  font-size: 13px;
}

.login-button {
  height: 48px;
  font-weight: 600;
  border-radius: 8px;
}

.register-link {
  text-align: center;
  margin-top: 28px;
  font-size: 13px;
  color: var(--text-secondary);
}

.register-link a {
  color: var(--secondary-color);
  font-weight: 700;
}

.login-footer {
  text-align: center;
  margin-top: 45px;
  color: #94a3b8;
  font-size: 11px;
}
</style>
