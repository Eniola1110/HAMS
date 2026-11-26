
<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api.js'

const statistics = ref({
  total_students: 0,
  total_hostels: 0,
  total_rooms: 0,
  pending_applications: 0,
  granted_applications: 0,
  rejected_applications: 0,
  available_spaces: 0
})

const loading = ref(true)
const errorMessage = ref('')

const loadDashboard = async () => {
  try {
    const response = await api.get('/admin/dashboard-stats')
    statistics.value = response.data.statistics
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to load dashboard statistics'
  } finally {
    loading.value = false
  }
}

onMounted(loadDashboard)
</script>

<template>
  <div>
    <div class="page-heading">
      <div>
        <h4>Dashboard Overview</h4>
        <p>Monitor hostel allocation activities and system information.</p>
      </div>
    </div>

    <div v-if="loading" class="hams-card">Loading dashboard...</div>
    <div v-else-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
    </div>

    <div v-else>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon blue"><i class="fa-solid fa-users"></i></div>
          <span>Total Students</span>
          <h3>{{ statistics.total_students }}</h3>
        </div>

        <div class="stat-card">
          <div class="stat-icon teal"><i class="fa-solid fa-building"></i></div>
          <span>Total Hostels</span>
          <h3>{{ statistics.total_hostels }}</h3>
        </div>

        <div class="stat-card">
          <div class="stat-icon purple"><i class="fa-solid fa-door-open"></i></div>
          <span>Total Rooms</span>
          <h3>{{ statistics.total_rooms }}</h3>
        </div>

        <div class="stat-card">
          <div class="stat-icon orange"><i class="fa-solid fa-clock"></i></div>
          <span>Pending Applications</span>
          <h3>{{ statistics.pending_applications }}</h3>
        </div>

        <div class="stat-card">
          <div class="stat-icon green"><i class="fa-solid fa-circle-check"></i></div>
          <span>Granted Applications</span>
          <h3>{{ statistics.granted_applications }}</h3>
        </div>

        <div class="stat-card">
          <div class="stat-icon red"><i class="fa-solid fa-circle-xmark"></i></div>
          <span>Rejected Applications</span>
          <h3>{{ statistics.rejected_applications }}</h3>
        </div>
      </div>

      <div class="hams-card availability-card">
        <div>
          <h6>Available Bed Spaces</h6>
          <p>Current spaces available across non-maintenance rooms.</p>
        </div>
        <h2>{{ statistics.available_spaces }}</h2>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-heading {
  margin-bottom: 25px;
}

.page-heading h4 {
  font-weight: 700;
  color: var(--primary-color);
}

.page-heading p,
.stat-card span,
.availability-card p {
  color: var(--text-secondary);
  font-size: 13px;
  margin-bottom: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.stat-card {
  background: white;
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 22px;
  box-shadow: var(--card-shadow);
}

.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 9px;
  display: grid;
  place-items: center;
  margin-bottom: 18px;
}

.blue { background: #dbeafe; color: #1d4ed8; }
.teal { background: #ccfbf1; color: #0f766e; }
.purple { background: #ede9fe; color: #6d28d9; }
.orange { background: #fef3c7; color: #b45309; }
.green { background: #dcfce7; color: #15803d; }
.red { background: #fee2e2; color: #b91c1c; }

.stat-card h3 {
  font-weight: 700;
  color: var(--primary-color);
  margin: 8px 0 0;
}

.availability-card {
  margin-top: 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.availability-card h6 {
  font-weight: 700;
}

.availability-card h2 {
  color: var(--secondary-color);
  font-weight: 800;
  margin: 0;
}

@media (max-width: 900px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 500px) {
  .stats-grid { grid-template-columns: 1fr; }
}
</style>
