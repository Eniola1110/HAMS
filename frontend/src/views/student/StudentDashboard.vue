<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../../services/api'

const student = ref(null)
const hostels = ref([])
const applications = ref([])
const allocation = ref(null)

const loading = ref(true)
const errorMessage = ref('')

const fullName = computed(() => {
  if (!student.value) return 'Student'

  return `${student.value.first_name} ${student.value.surname}`
})

const pendingCount = computed(() =>
  applications.value.filter(app => app.status === 'Pending').length
)

const grantedCount = computed(() =>
  applications.value.filter(app => app.status === 'Granted').length
)

const latestApplication = computed(() => applications.value[0] || null)

const formatDate = (date) => {
  if (!date) return 'Not available'

  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

const loadDashboard = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const allocationRequest = api.get('/student/allocation').catch(error => {
      if (error.response?.status === 404) {
        return { data: { allocation: null } }
      }
      throw error
    })

    const [
      profileResponse,
      hostelResponse,
      applicationResponse,
      allocationResponse
    ] = await Promise.all([
      api.get('/student/profile'),
      api.get('/student/hostels'),
      api.get('/student/applications'),
      allocationRequest
    ])

    student.value = profileResponse.data.student
    hostels.value = hostelResponse.data.hostels || []
    applications.value = applicationResponse.data.applications || []
    allocation.value = allocationResponse.data.allocation || null

  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      'Unable to load your dashboard. Please try again.'
  } finally {
    loading.value = false
  }
}

onMounted(loadDashboard)
</script>

<template>
  <div>
    <div v-if="loading" class="loading-state">
      Loading your dashboard...
    </div>

    <div v-else-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
      <button class="btn btn-sm btn-outline-danger ms-2" @click="loadDashboard">
        Try again
      </button>
    </div>

    <template v-else>
      <div class="welcome-section">
        <div>
          <h3>Welcome, {{ fullName }}!</h3>
          <p>Here's an overview of your hostel accommodation activities.</p>
        </div>

        <RouterLink to="/student/apply" class="btn btn-primary">
          Apply for Hostel
        </RouterLink>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-md-6 col-xl-3">
          <div class="dashboard-card">
            <div class="card-icon icon-blue">▤</div>
            <div>
              <small>Total Applications</small>
              <h3>{{ applications.length }}</h3>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-xl-3">
          <div class="dashboard-card">
            <div class="card-icon icon-yellow">◷</div>
            <div>
              <small>Pending Applications</small>
              <h3>{{ pendingCount }}</h3>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-xl-3">
          <div class="dashboard-card">
            <div class="card-icon icon-green">✓</div>
            <div>
              <small>Granted Applications</small>
              <h3>{{ grantedCount }}</h3>
            </div>
          </div>
        </div>

        <div class="col-md-6 col-xl-3">
          <div class="dashboard-card">
            <div class="card-icon icon-teal">⌂</div>
            <div>
              <small>Available Hostels</small>
              <h3>{{ hostels.length }}</h3>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-7">
          <div class="hams-card h-100">
            <div class="section-heading">
              <div>
                <h5>Recent Application</h5>
                <p>Your latest hostel application activity</p>
              </div>
              <RouterLink to="/student/applications">
                View all
              </RouterLink>
            </div>

            <div v-if="latestApplication" class="application-summary">
              <div>
                <small>Reference Code</small>
                <strong>{{ latestApplication.reference_code }}</strong>
              </div>

              <div>
                <small>Preferred Hostel</small>
                <strong>{{ latestApplication.preferred_hostel || 'Not available' }}</strong>
              </div>

              <div>
                <small>Date Submitted</small>
                <strong>{{ formatDate(latestApplication.requested_at) }}</strong>
              </div>

              <div>
                <small>Status</small>
                <span :class="['status-badge', `status-${latestApplication.status.toLowerCase()}`]">
                  {{ latestApplication.status }}
                </span>
              </div>
            </div>

            <div v-else class="empty-state">
              <p>You haven't submitted a hostel application yet.</p>
              <RouterLink to="/student/apply" class="btn btn-sm btn-primary">
                Apply now
              </RouterLink>
            </div>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="hams-card h-100">
            <h5 class="section-title">My Hostel Allocation</h5>

            <div v-if="allocation" class="allocation-details">
              <div class="allocation-icon">⌂</div>
              <h5>{{ allocation.hostel_name }}</h5>
              <p>Room {{ allocation.room_number }}</p>

              <div class="allocation-reference">
                <small>Reference Code</small>
                <strong>{{ allocation.reference_code }}</strong>
              </div>

              <span class="status-badge status-granted">Granted</span>
            </div>

            <div v-else class="empty-state">
              <div class="empty-icon">⌂</div>
              <p>You don't have an active hostel allocation yet.</p>
              <small>Your allocation details will appear here once approved.</small>
            </div>
          </div>
        </div>
      </div>

      <div class="hams-card mt-4">
        <div class="section-heading">
          <div>
            <h5>Available Hostels</h5>
            <p>Hostels matching your eligibility</p>
          </div>
          <RouterLink to="/student/apply">Apply now</RouterLink>
        </div>

        <div v-if="hostels.length" class="row g-3">
          <div
            v-for="hostel in hostels"
            :key="hostel.id"
            class="col-md-6 col-xl-4"
          >
            <div class="hostel-preview">
              <div class="hostel-preview-icon">⌂</div>
              <h6>{{ hostel.name }}</h6>
              <small>{{ hostel.gender_type }} Hostel</small>

              <div class="hostel-availability">
                <span>Available spaces</span>
                <strong>{{ Number(hostel.available_spaces) }}</strong>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="empty-state">
          No eligible hostels are currently available.
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 28px;
}

.welcome-section h3 {
  color: var(--primary-color);
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 6px;
}

.welcome-section p,
.section-heading p {
  color: var(--text-secondary);
  font-size: 12px;
  margin: 0;
}

.dashboard-card {
  background: white;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  box-shadow: var(--card-shadow);
}

.card-icon {
  width: 45px;
  height: 45px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  font-size: 23px;
  font-weight: 700;
}

.icon-blue { background: #dbeafe; color: #1d4ed8; }
.icon-yellow { background: #fef3c7; color: #b45309; }
.icon-green { background: #dcfce7; color: #15803d; }
.icon-teal { background: #ccfbf1; color: #0f766e; }

.dashboard-card small,
.application-summary small,
.allocation-reference small {
  display: block;
  color: var(--text-secondary);
  font-size: 11px;
}

.dashboard-card h3 {
  margin: 5px 0 0;
  color: var(--primary-color);
  font-size: 23px;
  font-weight: 700;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 22px;
}

.section-heading h5,
.section-title {
  color: var(--primary-color);
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 5px;
}

.section-heading a {
  color: var(--secondary-color);
  font-size: 12px;
  font-weight: 600;
}

.application-summary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px 15px;
}

.application-summary strong,
.allocation-reference strong {
  display: block;
  margin-top: 6px;
  font-size: 12px;
  overflow-wrap: anywhere;
}

.status-badge {
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 600;
  margin-top: 6px;
}

.empty-state {
  text-align: center;
  padding: 25px 10px;
  color: var(--text-secondary);
  font-size: 12px;
}

.empty-state p {
  margin-bottom: 12px;
}

.empty-icon,
.allocation-icon {
  font-size: 32px;
  color: var(--secondary-color);
  margin-bottom: 10px;
}

.allocation-details {
  text-align: center;
  padding: 10px;
}

.allocation-details h5 {
  color: var(--primary-color);
  font-weight: 700;
  font-size: 16px;
}

.allocation-details p {
  color: var(--text-secondary);
  font-size: 13px;
}

.allocation-reference {
  background: var(--background-color);
  padding: 12px;
  border-radius: 8px;
  margin: 15px 0;
}

.hostel-preview {
  padding: 17px;
  border: 1px solid var(--border-color);
  border-radius: 9px;
  height: 100%;
}

.hostel-preview-icon {
  color: var(--secondary-color);
  font-size: 25px;
  margin-bottom: 8px;
}

.hostel-preview h6 {
  color: var(--primary-color);
  font-weight: 700;
  margin-bottom: 4px;
}

.hostel-preview small {
  color: var(--text-secondary);
}

.hostel-availability {
  display: flex;
  justify-content: space-between;
  margin-top: 18px;
  padding-top: 12px;
  border-top: 1px solid var(--border-color);
  font-size: 11px;
}

.hostel-availability strong {
  color: var(--secondary-color);
}

.loading-state {
  padding: 50px 10px;
  text-align: center;
  color: var(--text-secondary);
}

@media (max-width: 576px) {
  .welcome-section {
    align-items: flex-start;
    flex-direction: column;
  }

  .application-summary {
    grid-template-columns: 1fr;
  }
}
</style>