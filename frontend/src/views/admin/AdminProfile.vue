
<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api.js'

const admin = ref(null)
const loading = ref(true)
const errorMessage = ref('')

const loadProfile = async () => {
  try {
    const response = await api.get('/admin/profile')
    admin.value = response.data.admin
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to load admin profile'
  } finally {
    loading.value = false
  }
}

onMounted(loadProfile)
</script>

<template>
  <div>
    <div class="page-heading">
      <h4>My Profile</h4>
      <p>View your administrator account information.</p>
    </div>

    <div v-if="loading" class="hams-card">Loading profile...</div>

    <div v-else-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
    </div>

    <div v-else-if="admin" class="hams-card profile-card">
      <div class="profile-header">
        <div class="profile-avatar">
          {{ admin.full_name?.charAt(0)?.toUpperCase() || 'A' }}
        </div>

        <div>
          <h5>{{ admin.full_name }}</h5>
          <span>System Administrator</span>
        </div>
      </div>

      <hr />

      <div class="profile-details">
        <div>
          <small>Full Name</small>
          <strong>{{ admin.full_name }}</strong>
        </div>

        <div>
          <small>Username</small>
          <strong>{{ admin.username }}</strong>
        </div>

        <div>
          <small>Admin ID</small>
          <strong>{{ admin.id }}</strong>
        </div>

        <div>
          <small>Account Created</small>
          <strong>
            {{ admin.created_at
              ? new Date(admin.created_at).toLocaleDateString()
              : 'Not available' }}
          </strong>
        </div>
      </div>

      <div class="profile-note">
        <strong>Need to update your account information?</strong>
        <p>
          Contact the system administrator to request changes to your
          administrator account.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-heading {
  margin-bottom: 22px;
}

.page-heading h4 {
  color: var(--primary-color);
  font-weight: 700;
}

.page-heading p {
  color: var(--text-secondary);
  font-size: 13px;
}

.profile-card {
  max-width: 750px;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 10px;
}

.profile-avatar {
  width: 65px;
  height: 65px;
  border-radius: 50%;
  background: var(--primary-color);
  color: white;
  display: grid;
  place-items: center;
  font-size: 25px;
  font-weight: 700;
}

.profile-header h5 {
  color: var(--primary-color);
  font-weight: 700;
  margin-bottom: 5px;
}

.profile-header span {
  color: var(--text-secondary);
  font-size: 12px;
}

.profile-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
  padding: 15px 0;
}

.profile-details small,
.profile-details strong {
  display: block;
}

.profile-details small {
  color: var(--text-secondary);
  font-size: 12px;
  margin-bottom: 6px;
}

.profile-details strong {
  font-size: 14px;
}

.profile-note {
  background: #f1f5f9;
  padding: 16px;
  border-radius: 8px;
  margin-top: 15px;
}

.profile-note strong {
  font-size: 13px;
}

.profile-note p {
  color: var(--text-secondary);
  font-size: 12px;
  margin: 6px 0 0;
}

@media (max-width: 500px) {
  .profile-details {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}
</style>
