<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api'

const applications = ref([])
const loading = ref(true)
const errorMessage = ref('')

const fetchApplications = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await api.get('/student/applications')
    applications.value = response.data.applications || []
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      'Unable to retrieve your applications.'
  } finally {
    loading.value = false
  }
}

const formatDate = (date) => {
  if (!date) return '—'

  return new Date(date).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const statusClass = (status) => `status-${status.toLowerCase()}`

onMounted(fetchApplications)
</script>

<template>
  <div>
    <div class="page-heading">
      <div>
        <h3>My Applications</h3>
        <p>View and track your hostel accommodation applications.</p>
      </div>

      <RouterLink to="/student/apply" class="btn btn-primary">
        New Application
      </RouterLink>
    </div>

    <div v-if="loading" class="loading-state">
      Loading your applications...
    </div>

    <div v-else-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
      <button class="btn btn-sm btn-outline-danger ms-2" @click="fetchApplications">
        Try again
      </button>
    </div>

    <div v-else class="hams-card">
      <div class="table-responsive">
        <table v-if="applications.length" class="table align-middle">
          <thead>
            <tr>
              <th>Reference Code</th>
              <th>Preferred Hostel</th>
              <th>Room</th>
              <th>Date Submitted</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="app in applications" :key="app.application_id">
              <td>
                <strong class="reference-code">{{ app.reference_code }}</strong>
              </td>

              <td>{{ app.preferred_hostel || '—' }}</td>

              <td>{{ app.room_number || 'Not allocated' }}</td>

              <td>{{ formatDate(app.requested_at) }}</td>

              <td>
                <span :class="['status-badge', statusClass(app.status)]">
                  {{ app.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-else class="empty-state">
          <div class="empty-icon">▤</div>
          <h6>No applications yet</h6>
          <p>You have not submitted a hostel application.</p>
          <RouterLink to="/student/apply" class="btn btn-primary btn-sm">
            Apply for Hostel
          </RouterLink>
        </div>
      </div>

      <div
        v-for="app in applications.filter(item => item.action_reason)"
        :key="`reason-${app.application_id}`"
        class="reason-box"
      >
        <strong>{{ app.reference_code }} — Admin's response</strong>
        <p>{{ app.action_reason }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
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
  margin: 0;
}

.table {
  font-size: 12px;
  min-width: 650px;
}

.table th {
  color: var(--text-secondary);
  font-weight: 600;
  font-size: 11px;
  background: #f8fafc;
  white-space: nowrap;
}

.table td {
  color: var(--text-primary);
  padding-top: 15px;
  padding-bottom: 15px;
}

.reference-code {
  color: var(--primary-color);
  overflow-wrap: anywhere;
}

.empty-state {
  text-align: center;
  padding: 45px 10px;
  color: var(--text-secondary);
  font-size: 12px;
}

.empty-state h6 {
  color: var(--primary-color);
  font-weight: 700;
}

.empty-icon {
  font-size: 35px;
  margin-bottom: 10px;
}

.reason-box {
  background: #f8fafc;
  border-left: 3px solid var(--secondary-color);
  padding: 13px;
  margin-top: 12px;
  border-radius: 5px;
}

.reason-box strong {
  color: var(--primary-color);
  font-size: 12px;
}

.reason-box p {
  margin: 6px 0 0;
  color: var(--text-secondary);
  font-size: 12px;
}
</style>