
<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api.js'

const hostels = ref([])
const rooms = ref([])
const loading = ref(true)

const errorMessage = ref('')
const successMessage = ref('')
const showForm = ref(false)
const editingId = ref(null)

const selectedHostel = ref('')

const form = ref({
  hostel_id: '',
  room_number: '',
  capacity: 4,
  status: 'Available'
})

const loadHostels = async () => {
  try {
    const response = await api.get('/admin/hostels')
    hostels.value = response.data.hostels
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to load hostels'
  }
}

const loadRooms = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const url = selectedHostel.value
      ? `/admin/rooms?hostel_id=${selectedHostel.value}`
      : '/admin/rooms'

    const response = await api.get(url)
    rooms.value = response.data.rooms
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to load rooms'
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  form.value = {
    hostel_id: '',
    room_number: '',
    capacity: 4,
    status: 'Available'
  }
  editingId.value = null
  showForm.value = false
}

const saveRoom = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  try {
    const payload = {
      room_number: form.value.room_number.trim(),
      capacity: Number(form.value.capacity)
    }

    let response

    if (editingId.value) {
      response = await api.put(`/admin/rooms/${editingId.value}`, {
        ...payload,
        status: form.value.status
      })
    } else {
      if (!form.value.hostel_id) {
        errorMessage.value = 'Please select a hostel.'
        return
      }

      response = await api.post(
        `/admin/hostels/${form.value.hostel_id}/rooms`,
        payload
      )
    }

    successMessage.value = response.data.message
    resetForm()
    await loadRooms()
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to save room'
  }
}

const editRoom = (room) => {
  editingId.value = room.id
  form.value = {
    hostel_id: room.hostel_id,
    room_number: room.room_number,
    capacity: room.capacity,
    status: room.status === 'Maintenance' ? 'Maintenance' : 'Available'
  }
  showForm.value = true
  errorMessage.value = ''
  successMessage.value = ''
}

const deleteRoom = async (room) => {
  if (!confirm(`Delete room ${room.room_number}?`)) return

  errorMessage.value = ''
  successMessage.value = ''

  try {
    const response = await api.delete(`/admin/rooms/${room.id}`)
    successMessage.value = response.data.message
    await loadRooms()
  } catch (error) {
    errorMessage.value =
      error.response?.data?.message || 'Unable to delete room'
  }
}

onMounted(async () => {
  await loadHostels()
  await loadRooms()
})
</script>

<template>
  <div>
    <div class="page-heading">
      <div>
        <h4>Room Management</h4>
        <p>Manage rooms, capacities and room availability.</p>
      </div>

      <button class="btn btn-primary btn-sm" @click="showForm = !showForm; editingId = null">
        <i class="fa-solid fa-plus me-1"></i> Add Room
      </button>
    </div>

    <div v-if="successMessage" class="alert alert-success">
      {{ successMessage }}
    </div>

    <div v-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
    </div>

    <div v-if="showForm" class="hams-card room-form">
      <h6>{{ editingId ? 'Edit Room' : 'Add New Room' }}</h6>

      <form @submit.prevent="saveRoom">
        <div class="row g-3">
          <div v-if="!editingId" class="col-md-4">
            <label class="form-label">Hostel</label>
            <select v-model="form.hostel_id" class="form-select" required>
              <option value="">Select hostel</option>
              <option
                v-for="hostel in hostels"
                :key="hostel.id"
                :value="hostel.id"
              >
                {{ hostel.name }}
              </option>
            </select>
          </div>

          <div class="col-md-4">
            <label class="form-label">Room Number</label>
            <input
              v-model="form.room_number"
              class="form-control"
              placeholder="e.g. NMH-101"
              required
            />
          </div>

          <div class="col-md-4">
            <label class="form-label">Room Capacity</label>
            <input
              v-model="form.capacity"
              type="number"
              min="1"
              class="form-control"
              required
            />
          </div>

          <div v-if="editingId" class="col-md-4">
            <label class="form-label">Room Status</label>
            <select v-model="form.status" class="form-select">
              <option value="Available">Available</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
        </div>

        <div class="d-flex gap-2 mt-3">
          <button class="btn btn-primary btn-sm" type="submit">
            {{ editingId ? 'Update Room' : 'Save Room' }}
          </button>
          <button class="btn btn-light btn-sm" type="button" @click="resetForm">
            Cancel
          </button>
        </div>
      </form>
    </div>

    <div class="hams-card table-card">
      <div class="filter-row">
        <div>
          <h6>All Rooms</h6>
          <small>Filter rooms by hostel</small>
        </div>

        <select
          v-model="selectedHostel"
          class="form-select hostel-filter"
          @change="loadRooms"
        >
          <option value="">All Hostels</option>
          <option
            v-for="hostel in hostels"
            :key="hostel.id"
            :value="hostel.id"
          >
            {{ hostel.name }}
          </option>
        </select>
      </div>

      <div v-if="loading">Loading rooms...</div>

      <div v-else-if="rooms.length === 0" class="empty-state">
        No rooms found.
      </div>

      <div v-else class="table-responsive">
        <table class="table align-middle">
          <thead>
            <tr>
              <th>Room</th>
              <th>Hostel</th>
              <th>Capacity</th>
              <th>Occupied</th>
              <th>Available</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="room in rooms" :key="room.id">
              <td class="fw-semibold">{{ room.room_number }}</td>
              <td>{{ room.hostel_name }}</td>
              <td>{{ room.capacity }}</td>
              <td>{{ room.currency_occupancy }}</td>
              <td>{{ room.available_spaces }}</td>
              <td>
                <span
                  class="room-status"
                  :class="`room-${room.status.toLowerCase()}`"
                >
                  {{ room.status }}
                </span>
              </td>
              <td>
                <div class="d-flex gap-2">
                  <button
                    class="btn btn-sm btn-outline-primary"
                    @click="editRoom(room)"
                  >
                    Edit
                  </button>
                  <button
                    class="btn btn-sm btn-outline-danger"
                    @click="deleteRoom(room)"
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
.filter-row {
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

.page-heading p,
.filter-row small {
  color: var(--text-secondary);
  font-size: 13px;
  margin: 0;
}

.room-form {
  margin-bottom: 20px;
}

.room-form h6,
.filter-row h6 {
  font-weight: 700;
  margin-bottom: 12px;
}

.form-label {
  font-size: 12px;
  font-weight: 600;
}

.table-card {
  padding: 20px;
}

.filter-row {
  margin-bottom: 18px;
}

.hostel-filter {
  max-width: 220px;
}

.table {
  min-width: 750px;
  font-size: 12px;
}

.table th {
  background: #f8fafc;
  color: var(--text-secondary);
  font-weight: 600;
}

.room-status {
  font-size: 11px;
  font-weight: 600;
  padding: 5px 9px;
  border-radius: 20px;
}

.room-available { background: #dcfce7; color: #166534; }
.room-full { background: #fef3c7; color: #92400e; }
.room-maintenance { background: #fee2e2; color: #991b1b; }

.empty-state {
  color: var(--text-secondary);
  font-size: 13px;
  padding: 25px 0;
}

@media (max-width: 600px) {
  .page-heading,
  .filter-row {
    align-items: flex-start;
    flex-direction: column;
  }

  .hostel-filter {
    max-width: 100%;
  }
}
</style>
