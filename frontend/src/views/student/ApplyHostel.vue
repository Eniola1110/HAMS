<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../../services/api'

const hostels = ref([])
const applications = ref([])
const selectedHostelId = ref('')
const loading = ref(true)
const submitting = ref(false)
const errorMessage = ref('')
const successApplication = ref(null)

const hasActiveApplication = computed(() =>
  applications.value.some(app =>
    app.status === 'Pending' || app.status === 'Granted'
  )
)

const fetchPageData = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const [hostelResponse, applicationResponse] = await Promise.all([
      api.get('/student/hostels'),
      api.get('/student/applications')
    ])

    hostels.value = hostelResponse.data.hostels || []
    applications.value = applicationResponse.data.applications || []
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      'Unable to load hostel information.'
  } finally {
    loading.value = false
  }
}

const submitApplication = async () => {
  errorMessage.value = ''
  successApplication.value = null

  if (!selectedHostelId.value) {
    errorMessage.value = 'Please select a hostel.'
    return
  }

  if (hasActiveApplication.value) {
    errorMessage.value = 'You already have a pending application or an active allocation.'
    return
  }

  submitting.value = true

  try {
    const response = await api.post('/student/applications', {
      preferred_hostel_id: Number(selectedHostelId.value)
    })

    successApplication.value = response.data.application
    selectedHostelId.value = ''

    const updatedApplications = await api.get('/student/applications')
    applications.value = updatedApplications.data.applications || []

  } catch (error) {
    errorMessage.value =
      error.response?.data?.message ||
      'Unable to submit your application. Please try again.'
  } finally {
    submitting.value = false
  }
}

onMounted(fetchPageData)
</script>

<template>
  <div>
    <div class="page-heading">
      <h3>Apply for Hostel</h3>
      <p>Choose an eligible hostel to submit your accommodation application.</p>
    </div>

    <div v-if="loading" class="loading-state">
      Loading available hostels...
    </div>

    <template v-else>
      <div v-if="errorMessage" class="alert alert-danger">
        {{ errorMessage }}
      </div>

      <div v-if="successApplication" class="alert alert-success">
        <h6 class="fw-bold">Application submitted successfully!</h6>
        <p class="mb-1">
          Your preferred hostel is
          <strong>{{ successApplication.preferred_hostel }}</strong>.
        </p>
        <p class="mb-2">
          Reference code:
          <strong>{{ successApplication.reference_code }}</strong>
        </p>
        <p class="mb-2">
          Status: <strong>{{ successApplication.status }}</strong>
        </p>
        <RouterLink to="/student/applications" class="alert-link">
          View my applications
        </RouterLink>
      </div>

      <div v-if="hasActiveApplication" class="alert alert-info">
        You already have a pending application or a granted hostel allocation.
        You cannot submit another application at this time.
        <div class="mt-2">
          <RouterLink to="/student/applications" class="alert-link">
            View application status
          </RouterLink>
        </div>
      </div>

      <div v-else-if="!successApplication" class="row g-4">
        <div class="col-lg-7">
          <div class="hams-card">
            <h5 class="form-heading">Hostel Selection</h5>
            <p class="form-description">
              Select one of the hostels available to you.
            </p>

            <div v-if="hostels.length">
              <div
                v-for="hostel in hostels"
                :key="hostel.id"
                class="hostel-option"
                :class="{ selected: selectedHostelId === String(hostel.id) }"
                @click="selectedHostelId = String(hostel.id)"
              >
                <input
                  type="radio"
                  name="hostel"
                  :value="String(hostel.id)"
                  v-model="selectedHostelId"
                />

                <div class="hostel-option-details">
                  <h6>{{ hostel.name }}</h6>
                  <small>{{ hostel.gender_type }} Hostel</small>

                  <div class="hostel-capacity">
                    <span>Available spaces</span>
                    <strong>{{ Number(hostel.available_spaces) }}</strong>
                  </div>
                </div>
              </div>

              <button
                class="btn btn-primary w-100 mt-3"
                :disabled="submitting || !selectedHostelId"
                @click="submitApplication"
              >
                {{ submitting ? 'Submitting...' : 'Submit Application' }}
              </button>
            </div>

            <div v-else class="empty-state">
              No eligible hostels are currently available.
            </div>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="hams-card information-card">
            <h5>Important Information</h5>
            <ul>
              <li>Only hostels matching your gender are displayed.</li>
              <li>You can only have one pending application at a time.</li>
              <li>You cannot submit another application after receiving an allocation.</li>
              <li>Submitting an application does not mean you have been allocated a room.</li>
              <li>You can track your application using the reference code provided after submission.</li>
            </ul>
          </div>
        </div>
      </div>
    </template>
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

.page-heading p,
.form-description {
  color: var(--text-secondary);
  font-size: 12px;
}

.form-heading {
  color: var(--primary-color);
  font-size: 16px;
  font-weight: 700;
}

.hostel-option {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  padding: 17px;
  margin-top: 13px;
  border: 1px solid var(--border-color);
  border-radius: 9px;
  cursor: pointer;
  transition: 0.2s;
}

.hostel-option:hover,
.hostel-option.selected {
  border-color: var(--secondary-color);
  background: #f0fdfa;
}

.hostel-option input {
  margin-top: 4px;
  accent-color: var(--secondary-color);
}

.hostel-option-details {
  flex: 1;
}

.hostel-option h6 {
  color: var(--primary-color);
  font-weight: 700;
  font-size: 13px;
  margin-bottom: 4px;
}

.hostel-option small {
  color: var(--text-secondary);
  font-size: 11px;
}

.hostel-capacity {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid var(--border-color);
  padding-top: 10px;
  margin-top: 13px;
  font-size: 11px;
}

.hostel-capacity strong {
  color: var(--secondary-color);
}

.information-card h5 {
  color: var(--primary-color);
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 18px;
}

.information-card ul {
  padding-left: 18px;
  margin: 0;
}

.information-card li {
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 1.7;
  margin-bottom: 12px;
}

.empty-state,
.loading-state {
  padding: 35px 10px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 12px;
}
</style>