
<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api.js'

const applications = ref([])
const loading = ref(true)
const errorMessage = ref('')
const successMessage = ref('')

const selectedApplication = ref(null)
const rooms = ref([])
const selectedRoomId = ref('')
const rejectionReason = ref('')
const actionLoading = ref(false)

const loadApplications = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await api.get('/admin/applications/pending')
    applications.value = response.data.applications
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to load applications'
  } finally {
    loading.value = false
  }
}

const chooseApplication = async (application) => {
  selectedApplication.value = application
  selectedRoomId.value = ''
  rejectionReason.value = ''
  rooms.value = []
  successMessage.value = ''
  errorMessage.value = ''

  try {
    const response = await api.get(
      `/admin/hostels/${application.hostel_id}/rooms`
    )
    rooms.value = response.data.rooms
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to load rooms'
  }
}

const grantApplication = async () => {
  if (!selectedRoomId.value) {
    errorMessage.value = 'Please select a room before granting this application.'
    return
  }

  if (!confirm('Are you sure you want to grant this application?')) return

  actionLoading.value = true
  errorMessage.value = ''

  try {
    const response = await api.patch(
      `/admin/applications/${selectedApplication.value.application_id}/grant`,
      { room_id: Number(selectedRoomId.value) }
    )

    successMessage.value = response.data.message
    selectedApplication.value = null
    await loadApplications()
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to grant application'
  } finally {
    actionLoading.value = false
  }
}

const rejectApplication = async () => {
  if (!rejectionReason.value.trim()) {
    errorMessage.value = 'Please provide a rejection reason.'
    return
  }

  if (!confirm('Are you sure you want to reject this application?')) return

  actionLoading.value = true
  errorMessage.value = ''

  try {
    const response = await api.patch(
      `/admin/applications/${selectedApplication.value.application_id}/reject`,
      { reason: rejectionReason.value.trim() }
    )

    successMessage.value = response.data.message
    selectedApplication.value = null
    await loadApplications()
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to reject application'
  } finally {
    actionLoading.value = false
  }
}

const closeReview = () => {
  selectedApplication.value = null
  rooms.value = []
  selectedRoomId.value = ''
  rejectionReason.value = ''
  errorMessage.value = ''
}

onMounted(loadApplications)
</script>

<template>
  <div>
    <div class="page-heading">
      <div>
        <h4>Hostel Applications</h4>
        <p>Review and process students' hostel applications.</p>
      </div>

      <button class="btn btn-outline-primary btn-sm" @click="loadApplications">
        <i class="fa-solid fa-rotate me-1"></i> Refresh
      </button>
    </div>

    <div v-if="successMessage" class="alert alert-success">
      {{ successMessage }}
      <button class="alert-close" @click="successMessage = ''">×</button>
    </div>

    <div v-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
      <button class="alert-close" @click="errorMessage = ''">×</button>
    </div>

    <div v-if="loading" class="hams-card">Loading applications...</div>

    <div v-else-if="applications.length === 0" class="hams-card empty-state">
      <i class="fa-solid fa-folder-open"></i>
      <h6>No pending applications</h6>
      <p>There are currently no applications waiting for review.</p>
    </div>

    <div v-else class="application-list">
      <div
        v-for="application in applications"
        :key="application.application_id"
        class="hams-card application-card"
      >
        <div class="application-top">
          <div>
            <span class="reference">{{ application.reference_code }}</span>
            <span class="status-badge status-pending">Pending</span>
          </div>
          <small>{{ new Date(application.requested_at).toLocaleDateString() }}</small>
        </div>

        <h6>
          {{ application.surname }} {{ application.first_name }}
          {{ application.middle_name || '' }}
        </h6>

        <div class="student-details">
          <div><small>Matric Number</small><strong>{{ application.matric_no }}</strong></div>
          <div><small>Department</small><strong>{{ application.department }}</strong></div>
          <div><small>Level</small><strong>{{ application.level }}</strong></div>
          <div><small>Gender</small><strong>{{ application.gender }}</strong></div>
          <div><small>Preferred Hostel</small><strong>{{ application.preferred_hostel }}</strong></div>
        </div>

        <button
          class="btn btn-primary btn-sm mt-3"
          @click="chooseApplication(application)"
        >
          Review Application
        </button>

        <div
          v-if="selectedApplication?.application_id === application.application_id"
          class="review-panel"
        >
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h6 class="mb-0">Review Application</h6>
            <button class="btn btn-sm btn-light" @click="closeReview">Close</button>
          </div>

          <label class="form-label">Select an available room</label>

          <select v-model="selectedRoomId" class="form-select mb-3">
            <option value="">Choose a room</option>
            <option
              v-for="room in rooms.filter(
                room => room.status === 'Available' &&
                Number(room.currency_occupancy) < Number(room.capacity)
              )"
              :key="room.id"
              :value="room.id"
            >
              {{ room.room_number }} —
              {{ Number(room.capacity) - Number(room.currency_occupancy) }}
              space(s) available
            </option>
          </select>

          <p v-if="rooms.length === 0" class="text-muted small">
            No rooms were found for this hostel.
          </p>

          <div class="d-flex flex-wrap gap-2 mb-3">
            <button
              class="btn btn-success btn-sm"
              :disabled="actionLoading"
              @click="grantApplication"
            >
              {{ actionLoading ? 'Processing...' : 'Grant Application' }}
            </button>
          </div>

          <hr />

          <label class="form-label">Rejection reason</label>
          <textarea
            v-model="rejectionReason"
            class="form-control mb-2"
            rows="3"
            maxlength="255"
            placeholder="Enter a reason if rejecting this application"
          ></textarea>

          <button
            class="btn btn-danger btn-sm"
            :disabled="actionLoading"
            @click="rejectApplication"
          >
            Reject Application
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 22px;
  gap: 12px;
}

.page-heading h4 {
  color: var(--primary-color);
  font-weight: 700;
}

.page-heading p {
  color: var(--text-secondary);
  font-size: 13px;
  margin: 0;
}

.application-list {
  display: grid;
  gap: 16px;
}

.application-card h6 {
  font-weight: 700;
  margin: 16px 0;
}

.application-top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.application-top small,
.reference {
  font-size: 12px;
  color: var(--text-secondary);
}

.reference {
  font-weight: 700;
  color: var(--primary-color);
  margin-right: 10px;
}

.student-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.student-details small,
.student-details strong {
  display: block;
}

.student-details small {
  color: var(--text-secondary);
  font-size: 11px;
  margin-bottom: 4px;
}

.student-details strong {
  font-size: 13px;
  overflow-wrap: anywhere;
}

.review-panel {
  margin-top: 20px;
  padding: 18px;
  background: #f8fafc;
  border: 1px solid var(--border-color);
  border-radius: 9px;
}

.empty-state {
  text-align: center;
  padding: 45px 20px;
}

.empty-state i {
  font-size: 30px;
  color: var(--text-secondary);
  margin-bottom: 15px;
}

.empty-state p {
  color: var(--text-secondary);
  font-size: 13px;
}

.alert-close {
  float: right;
  border: 0;
  background: transparent;
  font-size: 20px;
}

@media (max-width: 600px) {
  .student-details {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
