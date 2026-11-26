<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api'

const student = ref(null)
const loading = ref(true)
const errorMessage = ref('')

const fetchProfile = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await api.get('/student/profile')
    student.value = response.data.student
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      'Unable to retrieve your profile.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchProfile)
</script>

<template>
  <div>
    <div class="page-heading">
      <h3>My Profile</h3>
      <p>View your registered student information.</p>
    </div>

    <div v-if="loading" class="loading-state">
      Loading your profile...
    </div>

    <div v-else-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
      <button class="btn btn-sm btn-outline-danger ms-2" @click="fetchProfile">
        Try again
      </button>
    </div>

    <div v-else-if="student" class="hams-card profile-card">
      <div class="profile-header">
        <div class="profile-avatar">
          {{ student.first_name?.charAt(0) }}{{ student.surname?.charAt(0) }}
        </div>

        <div>
          <h5>{{ student.first_name }} {{ student.surname }}</h5>
          <p>{{ student.matric_no }}</p>
        </div>
      </div>

      <div class="profile-section">
        <h6>Personal Information</h6>

        <div class="row g-4">
          <div class="col-md-6">
            <label>First Name</label>
            <p>{{ student.first_name || '—' }}</p>
          </div>

          <div class="col-md-6">
            <label>Surname</label>
            <p>{{ student.surname || '—' }}</p>
          </div>

          <div class="col-md-6">
            <label>Middle Name</label>
            <p>{{ student.middle_name || '—' }}</p>
          </div>

          <div class="col-md-6">
            <label>Gender</label>
            <p>{{ student.gender || '—' }}</p>
          </div>

          <div class="col-md-6">
            <label>Email Address</label>
            <p>{{ student.email || '—' }}</p>
          </div>

          <div class="col-md-6">
            <label>Matriculation Number</label>
            <p>{{ student.matric_no || '—' }}</p>
          </div>
        </div>
      </div>

      <div class="profile-section">
        <h6>Academic Information</h6>

        <div class="row g-4">
          <div class="col-md-6">
            <label>Level</label>
            <p>{{ student.level || '—' }}</p>
          </div>

          <div class="col-md-6">
            <label>Department</label>
            <p>{{ student.department || '—' }}</p>
          </div>

          <div class="col-md-6">
            <label>College</label>
            <p>{{ student.college || '—' }}</p>
          </div>
        </div>
      </div>

      <div class="profile-note">
        Your profile information is retrieved from your registered student record.
        Contact the appropriate administrator if any information needs correction.
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-heading {
  margin-bottom: 25px;
}

.page-heading h3 {
  color: var(--primary-color);
  font-size: 22px;
  font-weight: 700;
}

.page-heading p {
  color: var(--text-secondary);
  font-size: 12px;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 15px;
  padding-bottom: 25px;
  border-bottom: 1px solid var(--border-color);
}

.profile-avatar {
  width: 60px;
  height: 60px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--secondary-light);
  color: var(--secondary-color);
  font-size: 20px;
  font-weight: 700;
}

.profile-header h5 {
  color: var(--primary-color);
  font-weight: 700;
  margin-bottom: 5px;
}

.profile-header p {
  color: var(--text-secondary);
  font-size: 12px;
  margin: 0;
}

.profile-section {
  padding: 25px 0;
  border-bottom: 1px solid var(--border-color);
}

.profile-section h6 {
  color: var(--primary-color);
  font-weight: 700;
  font-size: 13px;
  margin-bottom: 22px;
}

.profile-section label {
  display: block;
  color: var(--text-secondary);
  font-size: 11px;
  margin-bottom: 6px;
}

.profile-section p {
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  margin: 0;
  overflow-wrap: anywhere;
}

.profile-note {
  background: #f0fdfa;
  color: #0f766e;
  padding: 14px;
  border-radius: 7px;
  margin-top: 22px;
  font-size: 11px;
  line-height: 1.6;
}

.loading-state {
  padding: 50px 10px;
  text-align: center;
  color: var(--text-secondary);
}
</style>