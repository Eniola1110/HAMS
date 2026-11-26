
<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api.js'

const hostels = ref([])
const loading = ref(true)
const errorMessage = ref('')
const successMessage = ref('')

const showForm = ref(false)
const editingId = ref(null)

const form = ref({
  name: '',
  gender_type: '',
  total_capacity: ''
})

const resetForm = () => {
  form.value = {
    name: '',
    gender_type: '',
    total_capacity: ''
  }
  editingId.value = null
  showForm.value = false
}

const loadHostels = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await api.get('/admin/hostels')
    hostels.value = response.data.hostels
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to load hostels'
  } finally {
    loading.value = false
  }
}

const saveHostel = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  try {
    const payload = {
      name: form.value.name.trim(),
      gender_type: form.value.gender_type,
      total_capacity: Number(form.value.total_capacity)
    }

    let response

    if (editingId.value) {
      response = await api.put(`/admin/hostels/${editingId.value}`, payload)
    } else {
      response = await api.post('/admin/hostels', payload)
    }

    successMessage.value = response.data.message
    resetForm()
    await loadHostels()
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to save hostel'
  }
}

const editHostel = (hostel) => {
  editingId.value = hostel.id
  form.value = {
    name: hostel.name,
    gender_type: hostel.gender_type,
    total_capacity: hostel.total_capacity
  }
  showForm.value = true
  errorMessage.value = ''
  successMessage.value = ''
}

const deleteHostel = async (hostel) => {
  if (!confirm(`Delete ${hostel.name}? This action cannot be undone.`)) return

  errorMessage.value = ''
  successMessage.value = ''

  try {
    const response = await api.delete(`/admin/hostels/${hostel.id}`)
    successMessage.value = response.data.message
    await loadHostels()
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to delete hostel'
  }
}

onMounted(loadHostels)
</script>

<template>
  <div>
    <div class="page-heading">
      <div>
        <h4>Hostel Management</h4>
        <p>Create and manage the institution's hostels.</p>
      </div>

      <button
        class="btn btn-primary btn-sm"
        @click="showForm = !showForm; editingId = null"
      >
        <i class="fa-solid fa-plus me-1"></i> Add Hostel
      </button>
    </div>

    <div v-if="successMessage" class="alert alert-success">
      {{ successMessage }}
    </div>

    <div v-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
    </div>

    <div v-if="showForm" class="hams-card hostel-form">
      <h6>{{ editingId ? 'Edit Hostel' : 'Add New Hostel' }}</h6>

      <form @submit.prevent="saveHostel">
        <div class="row g-3">
          <div class="col-md-5">
            <label class="form-label">Hostel Name</label>
            <input
              v-model="form.name"
              type="text"
              class="form-control"
              placeholder="Enter hostel name"
              required
            />
          </div>

          <div class="col-md-3">
            <label class="form-label">Gender Type</label>
            <select v-model="form.gender_type" class="form-select" required>
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div class="col-md-4">
            <label class="form-label">Total Capacity</label>
            <input
              v-model="form.total_capacity"
              type="number"
              min="1"
              class="form-control"
              placeholder="Enter capacity"
              required
            />
          </div>
        </div>

        <div class="d-flex gap-2 mt-3">
          <button type="submit" class="btn btn-primary btn-sm">
            {{ editingId ? 'Update Hostel' : 'Save Hostel' }}
          </button>
          <button type="button" class="btn btn-light btn-sm" @click="resetForm">
            Cancel
          </button>
        </div>
      </form>
    </div>

    <div class="hams-card table-card">
      <div class="table-heading">
        <h6>All Hostels</h6>
        <button class="btn btn-outline-primary btn-sm" @click="loadHostels">
          Refresh
        </button>
      </div>

      <div v-if="loading">Loading hostels...</div>

      <div v-else-if="hostels.length === 0" class="empty-state">
        No hostels have been added yet.
      </div>

      <div v-else class="table-responsive">
        <table class="table align-middle">
          <thead>
            <tr>
              <th>Hostel Name</th>
              <th>Gender</th>
              <th>Capacity</th>
              <th>Rooms</th>
              <th>Occupied</th>
              <th>Available</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="hostel in hostels" :key="hostel.id">
              <td class="fw-semibold">{{ hostel.name }}</td>
              <td>{{ hostel.gender_type }}</td>
              <td>{{ hostel.total_capacity }}</td>
              <td>{{ hostel.room_count }}</td>
              <td>{{ hostel.occupied_spaces }}</td>
              <td>{{ hostel.available_spaces }}</td>
              <td>
                <div class="d-flex gap-2">
                  <button
                    class="btn btn-sm btn-outline-primary"
                    @click="editHostel(hostel)"
                  >
                    Edit
                  </button>
                  <button
                    class="btn btn-sm btn-outline-danger"
                    @click="deleteHostel(hostel)"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-heading,
.table-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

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
  margin: 0;
}

.hostel-form {
  margin-bottom: 20px;
}

.hostel-form h6,
.table-heading h6 {
  font-weight: 700;
  margin-bottom: 18px;
}

.form-label {
  font-size: 12px;
  font-weight: 600;
}

.table-card {
  padding: 20px;
}

.table-heading {
  margin-bottom: 10px;
}

.table {
  font-size: 12px;
  min-width: 750px;
}

.table th {
  color: var(--text-secondary);
  font-weight: 600;
  background: #f8fafc;
}

.empty-state {
  color: var(--text-secondary);
  font-size: 13px;
  padding: 25px 0;
}

@media (max-width: 600px) {
  .page-heading {
    align-items: flex-start;
  }
}
</style>
