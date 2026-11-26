
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../services/api'

const router = useRouter()

// Form data
const matricNumber = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

// Verification data
const verifiedStudent = ref(null)
const isVerified = ref(false)

// Loading and messages
const verifying = ref(false)
const registering = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

// Verify matriculation number
const verifyMatric = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  verifiedStudent.value = null
  isVerified.value = false

  if (!matricNumber.value.trim()) {
    errorMessage.value = 'Please enter your matriculation number.'
    return
  }

  verifying.value = true

  try {
    const response = await api.post('/auth/verify-matric', {
      matric_no: matricNumber.value.trim()
    })

    verifiedStudent.value = response.data.student
    isVerified.value = true

  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      'Unable to verify matriculation number. Please try again.'
  } finally {
    verifying.value = false
  }
}

// Register student
const handleRegister = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!isVerified.value) {
    errorMessage.value = 'Please verify your matriculation number first.'
    return
  }

  if (!email.value.trim() || !password.value || !confirmPassword.value) {
    errorMessage.value = 'Please complete all the required fields.'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Passwords do not match.'
    return
  }

  registering.value = true

  try {
    const response = await api.post('/auth/register', {
      matric_no: matricNumber.value.trim(),
      email: email.value.trim(),
      password: password.value
    })

    successMessage.value = response.data.message

    // Clear form after successful registration
    matricNumber.value = ''
    email.value = ''
    password.value = ''
    confirmPassword.value = ''
    verifiedStudent.value = null
    isVerified.value = false

  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      'Registration failed. Please try again.'
  } finally {
    registering.value = false
  }
}

const goToLogin = () => {
  router.push('/login')
}
</script>

<template>
  <div class="register-page">
    <div class="register-container">

      <div class="text-center mb-4">
        <div class="register-icon">
          <i class="fas fa-user-plus"></i>
        </div>

        <h2>Create Your Account</h2>
        <p class="text-muted">
          Register to access the HAMS student portal.
        </p>
      </div>

      <!-- Error message -->
      <div v-if="errorMessage" class="alert alert-danger">
        {{ errorMessage }}
      </div>

      <!-- Success message -->
      <div v-if="successMessage" class="alert alert-success">
        {{ successMessage }}
      </div>

      <!-- Matriculation verification -->
      <form @submit.prevent="verifyMatric" v-if="!isVerified && !successMessage">

        <div class="mb-3">
          <label class="form-label">Matriculation Number</label>

          <input
            type="text"
            class="form-control"
            v-model="matricNumber"
            placeholder="Enter your matriculation number"
            required
          />
        </div>

        <button
          type="submit"
          class="btn btn-primary w-100"
          :disabled="verifying"
        >
          <span v-if="verifying">
            <i class="fas fa-spinner fa-spin me-2"></i>
            Verifying...
          </span>

          <span v-else>
            <i class="fas fa-check-circle me-2"></i>
            Verify Matric Number
          </span>
        </button>

      </form>

      <!-- Verified student details and registration form -->
      <div v-if="isVerified && verifiedStudent && !successMessage">

        <div class="verified-box mb-4">
          <div class="d-flex align-items-center mb-3">
            <i class="fas fa-check-circle text-success me-2"></i>
            <strong>Student Details Verified</strong>
          </div>

          <div class="student-detail">
            <span>Full Name</span>
            <strong>
              {{ verifiedStudent.surname }}
              {{ verifiedStudent.first_name }}
              {{ verifiedStudent.middle_name || '' }}
            </strong>
          </div>

          <div class="student-detail">
            <span>Matric Number</span>
            <strong>{{ verifiedStudent.matric_no }}</strong>
          </div>

          <div class="student-detail">
            <span>Gender</span>
            <strong>{{ verifiedStudent.gender }}</strong>
          </div>

          <div class="student-detail">
            <span>Department</span>
            <strong>{{ verifiedStudent.department }}</strong>
          </div>

          <div class="student-detail">
            <span>Level</span>
            <strong>{{ verifiedStudent.level }}</strong>
          </div>

          <div class="student-detail">
            <span>College</span>
            <strong>{{ verifiedStudent.college }}</strong>
          </div>
        </div>

        <form @submit.prevent="handleRegister">

          <div class="mb-3">
            <label class="form-label">Email Address</label>

            <input
              type="email"
              class="form-control"
              v-model="email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>

            <input
              type="password"
              class="form-control"
              v-model="password"
              placeholder="Create a password"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Confirm Password</label>

            <input
              type="password"
              class="form-control"
              v-model="confirmPassword"
              placeholder="Enter your password again"
              required
            />
          </div>

          <button
            type="submit"
            class="btn btn-secondary w-100"
            :disabled="registering"
          >
            <span v-if="registering">
              <i class="fas fa-spinner fa-spin me-2"></i>
              Creating Account...
            </span>

            <span v-else>
              <i class="fas fa-user-plus me-2"></i>
              Create Account
            </span>
          </button>

        </form>
      </div>

      <!-- Registration completed -->
      <div v-if="successMessage" class="text-center mt-3">
        <button class="btn btn-primary w-100" @click="goToLogin">
          Proceed to Login
          <i class="fas fa-arrow-right ms-2"></i>
        </button>
      </div>

      <div class="text-center mt-4">
        <p class="text-muted mb-0">
          Already have an account?
          <router-link to="/login" class="login-link">
            Sign in
          </router-link>
        </p>
      </div>

    </div>
  </div>
</template>

<style scoped>
.register-page {
  width: 100%;
  padding: 30px 15px;
}

.register-container {
  max-width: 480px;
  margin: 0 auto;
}

.register-icon {
  width: 55px;
  height: 55px;
  background: var(--secondary-light);
  color: var(--secondary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  font-size: 22px;
  margin: 0 auto 18px;
}

.register-container h2 {
  color: var(--primary-color);
  font-weight: 700;
  font-size: 25px;
}

.verified-box {
  background: #f0fdfa;
  border: 1px solid #99f6e4;
  border-radius: 10px;
  padding: 18px;
}

.verified-box > div:first-child {
  color: #166534;
}

.student-detail {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  padding: 9px 0;
  border-bottom: 1px solid #d1e7e2;
}

.student-detail:last-child {
  border-bottom: none;
}

.student-detail span {
  color: var(--text-secondary);
}

.student-detail strong {
  text-align: right;
  color: var(--text-primary);
}

.login-link {
  color: var(--secondary-color);
  font-weight: 600;
}

.login-link:hover {
  text-decoration: underline;
}

@media (max-width: 480px) {
  .student-detail {
    flex-direction: column;
    gap: 3px;
  }

  .student-detail strong {
    text-align: left;
  }
}
</style>
