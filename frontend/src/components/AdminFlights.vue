<script setup>
import '../assets/styles/AdminFlights.css'
import { ref, onMounted } from 'vue'
import api from '../api'

const flights = ref([])
const airports = ref([])
const loading = ref(false)
const submitLoading = ref(false)
const error = ref(null)
const successMsg = ref(null)

const showModal = ref(false)
const modalMode = ref('create')
const deleteTarget = ref(null)
const showDeleteConfirm = ref(false)

const form = ref({
  id: '', flightNo: '', originAirportId: '', destinationAirportId: '',
  departureTime: '', arrivalTime: '', price: ''
})
const formError = ref(null)

function clearMessages() {
  error.value = null
  successMsg.value = null
  formError.value = null
}

async function fetchAll() {
  loading.value = true
  try {
    const [flightsRes, airportsRes] = await Promise.all([
      api.get('/flights'),
      api.get('/airports')
    ])
    flights.value = flightsRes.data.flights
    airports.value = airportsRes.data.airports
  } catch (err) {
    error.value = 'Failed to load data.'
  } finally {
    loading.value = false
  }
}

function airportLabel(id) {
  const a = airports.value.find(a => a._id === id || (a._id?.toString?.() === id?.toString?.()))
  return a ? `${a.code} 窶・${a.city}` : id
}

function openCreate() {
  clearMessages()
  form.value = { id: '', flightNo: '', originAirportId: '', destinationAirportId: '', departureTime: '', arrivalTime: '', price: '' }
  modalMode.value = 'create'
  showModal.value = true
}

function openEdit(flight) {
  clearMessages()
  form.value = {
    id: flight._id,
    flightNo: flight.flightNo,
    originAirportId: flight.originAirportId?._id || flight.originAirportId,
    destinationAirportId: flight.destinationAirportId?._id || flight.destinationAirportId,
    departureTime: flight.departureTime,
    arrivalTime: flight.arrivalTime,
    price: flight.price
  }
  modalMode.value = 'edit'
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  formError.value = null
}

async function submitForm() {
  const { id, flightNo, originAirportId, destinationAirportId, departureTime, arrivalTime, price } = form.value
  if (!flightNo || !originAirportId || !destinationAirportId || !departureTime || !arrivalTime || price === '') {
    formError.value = 'All fields are required.'
    return
  }
  if (originAirportId === destinationAirportId) {
    formError.value = 'Origin and destination airports cannot be the same.'
    return
  }
  submitLoading.value = true
  formError.value = null
  try {
    if (modalMode.value === 'create') {
      await api.post('/flights/create-flight', { flightNo, originAirportId, destinationAirportId, departureTime, arrivalTime, price: Number(price) })
      successMsg.value = 'Flight created successfully.'
    } else {
      await api.patch('/flights/update-flight', { id, flightNo, originAirportId, destinationAirportId, departureTime, arrivalTime, price: Number(price) })
      successMsg.value = 'Flight updated successfully.'
    }
    closeModal()
    await fetchAll()
  } catch (err) {
    formError.value = err.response?.data?.message || 'Something went wrong.'
  } finally {
    submitLoading.value = false
  }
}

function confirmDelete(flight) {
  clearMessages()
  deleteTarget.value = flight
  showDeleteConfirm.value = true
}

function cancelDelete() {
  deleteTarget.value = null
  showDeleteConfirm.value = false
}

async function executeDelete() {
  submitLoading.value = true
  try {
    await api.delete('/flights/delete-flight', { data: { id: deleteTarget.value._id } })
    successMsg.value = `Flight "${deleteTarget.value.flightNo}" deleted.`
    cancelDelete()
    await fetchAll()
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to delete flight.'
    cancelDelete()
  } finally {
    submitLoading.value = false
  }
}

onMounted(fetchAll)
</script>

<template>
  <div class="admin-page">
    <div class="container py-5">
      <!-- Header -->
      <div class="admin-header mb-4">
        <div>
          <h1 class="admin-title">
            <i class="bi bi-airplane me-2"></i>Manage Flights
          </h1>
          <p class="admin-subtitle">Create, edit, and remove flight routes</p>
        </div>
        <button class="btn-primary" @click="openCreate">
          <i class="bi bi-plus-lg me-2"></i>Add Flight
        </button>
      </div>

      <!-- Alerts -->
      <div v-if="successMsg" class="alert-box alert-success mb-4">
        <i class="bi bi-check-circle-fill me-2"></i>{{ successMsg }}
      </div>
      <div v-if="error" class="alert-box alert-danger mb-4">
        <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ error }}
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-sienna" role="status"></div>
      </div>

      <!-- Table -->
      <div v-else class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Flight No.</th>
              <th>Origin</th>
              <th>Destination</th>
              <th>Departure</th>
              <th>Arrival</th>
              <th>Base Price</th>
              <th class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="flights.length === 0">
              <td colspan="7" class="empty-row">No flights added yet.</td>
            </tr>
            <tr v-for="flight in flights" :key="flight._id">
              <td>
                <span class="flight-badge">
                  <i class="bi bi-airplane-fill me-1"></i>{{ flight.flightNo }}
                </span>
              </td>
              <td>
                <span class="airport-cell">
                  <span class="code-chip">{{ flight.originAirportId?.code }}</span>
                  <span class="city-name">{{ flight.originAirportId?.city }}</span>
                </span>
              </td>
              <td>
                <span class="airport-cell">
                  <span class="code-chip">{{ flight.destinationAirportId?.code }}</span>
                  <span class="city-name">{{ flight.destinationAirportId?.city }}</span>
                </span>
              </td>
              <td class="time-cell">{{ flight.departureTime }}</td>
              <td class="time-cell">{{ flight.arrivalTime }}</td>
              <td class="price-cell">&#8369{{ flight.price?.toLocaleString() }}</td>
              <td class="text-end">
                <button class="btn-action btn-edit" @click="openEdit(flight)">
                  <i class="bi bi-pencil-fill"></i>
                </button>
                <button class="btn-action btn-delete" @click="confirmDelete(flight)">
                  <i class="bi bi-trash-fill"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Create / Edit Modal -->
    <div v-if="showModal" class="modal-backdrop" @click.self="closeModal">
      <div class="modal-box">
        <div class="modal-header-bar">
          <h4 class="modal-title">
            {{ modalMode === 'create' ? 'Add New Flight' : 'Edit Flight' }}
          </h4>
          <button class="modal-close" @click="closeModal">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>

        <div class="modal-body-content">
          <div v-if="formError" class="alert-box alert-danger mb-3">
            <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ formError }}
          </div>

          <div class="form-grid">
            <div class="form-group form-group-full">
              <label>Flight Number</label>
              <input v-model="form.flightNo" class="text-uppercase-input" type="text" placeholder="e.g. VA101" />
            </div>

            <div class="form-group">
              <label>Origin Airport</label>
              <select v-model="form.originAirportId">
                <option value="" disabled>Select origin airport</option>
                <option v-for="a in airports" :key="a._id" :value="a._id">
                  {{ a.code }}・{{ a.name }} ({{ a.city }})
                </option>
              </select>
            </div>

            <div class="form-group">
              <label>Destination Airport</label>
              <select v-model="form.destinationAirportId">
                <option value="" disabled>Select destination airport</option>
                <option v-for="a in airports" :key="a._id" :value="a._id">
                  {{ a.code }}・{{ a.name }} ({{ a.city }})
                </option>
              </select>
            </div>

            <div class="form-group">
              <label>Departure Time <span class="label-hint">(HH:mm)</span></label>
              <input v-model="form.departureTime" type="time" />
            </div>

            <div class="form-group">
              <label>Arrival Time <span class="label-hint">(HH:mm)</span></label>
              <input v-model="form.arrivalTime" type="time" />
            </div>

            <div class="form-group form-group-full">
              <label>Base Price (&#8369)</label>
              <input v-model="form.price" type="number" min="0" placeholder="e.g. 2500" />
            </div>
          </div>
        </div>

        <div class="modal-footer-bar">
          <button class="btn-secondary" @click="closeModal">Cancel</button>
          <button class="btn-primary" :disabled="submitLoading" @click="submitForm">
            <span v-if="submitLoading" class="spinner-border spinner-border-sm me-2"></span>
            {{ modalMode === 'create' ? 'Create Flight' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Delete Confirm -->
    <div v-if="showDeleteConfirm" class="modal-backdrop" @click.self="cancelDelete">
      <div class="modal-box modal-box-sm">
        <div class="modal-header-bar">
          <h4 class="modal-title delete-title">
            <i class="bi bi-exclamation-triangle-fill me-2"></i>Delete Flight
          </h4>
          <button class="modal-close" @click="cancelDelete">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        <div class="modal-body-content">
          <p class="delete-msg">
            Are you sure you want to delete flight
            <strong>{{ deleteTarget?.flightNo }}</strong>?
            This action cannot be undone.
          </p>
        </div>
        <div class="modal-footer-bar">
          <button class="btn-secondary" @click="cancelDelete">Cancel</button>
          <button class="btn-danger" :disabled="submitLoading" @click="executeDelete">
            <span v-if="submitLoading" class="spinner-border spinner-border-sm me-2"></span>
            Delete Flight
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

