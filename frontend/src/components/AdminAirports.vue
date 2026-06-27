<script setup>
import '../assets/styles/AdminAirports.css'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'

const router = useRouter()

const airports = ref([])
const loading = ref(false)
const submitLoading = ref(false)
const error = ref(null)
const successMsg = ref(null)

// Modal state
const showModal = ref(false)
const modalMode = ref('create') // 'create' | 'edit'
const deleteTarget = ref(null)
const showDeleteConfirm = ref(false)

const form = ref({ id: '', name: '', city: '', country: '', code: '' })
const formError = ref(null)

function clearMessages() {
  error.value = null
  successMsg.value = null
  formError.value = null
}

async function fetchAirports() {
  loading.value = true
  try {
    const res = await api.get('/airports')
    airports.value = res.data.airports
  } catch (err) {
    error.value = 'Failed to load airports.'
  } finally {
    loading.value = false
  }
}

function openCreate() {
  clearMessages()
  form.value = { id: '', name: '', city: '', country: '', code: '' }
  modalMode.value = 'create'
  showModal.value = true
}

function openEdit(airport) {
  clearMessages()
  form.value = {
    id: airport._id,
    name: airport.name,
    city: airport.city,
    country: airport.country,
    code: airport.code
  }
  modalMode.value = 'edit'
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  formError.value = null
}

async function submitForm() {
  if (!form.value.name || !form.value.city || !form.value.country || !form.value.code) {
    formError.value = 'All fields are required.'
    return
  }
  submitLoading.value = true
  formError.value = null
  try {
    if (modalMode.value === 'create') {
      await api.post('/airports/create-airport', {
        name: form.value.name,
        city: form.value.city,
        country: form.value.country,
        code: form.value.code
      })
      successMsg.value = 'Airport created successfully.'
    } else {
      await api.patch('/airports/update-airport', {
        id: form.value.id,
        name: form.value.name,
        city: form.value.city,
        country: form.value.country,
        code: form.value.code
      })
      successMsg.value = 'Airport updated successfully.'
    }
    closeModal()
    await fetchAirports()
  } catch (err) {
    formError.value = err.response?.data?.message || 'Something went wrong.'
  } finally {
    submitLoading.value = false
  }
}

function confirmDelete(airport) {
  clearMessages()
  deleteTarget.value = airport
  showDeleteConfirm.value = true
}

function cancelDelete() {
  deleteTarget.value = null
  showDeleteConfirm.value = false
}

async function executeDelete() {
  if (!deleteTarget.value) return
  submitLoading.value = true
  try {
    await api.delete('/airports/delete-airport', { data: { id: deleteTarget.value._id } })
    successMsg.value = `Airport "${deleteTarget.value.name}" deleted.`
    cancelDelete()
    await fetchAirports()
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to delete airport.'
    cancelDelete()
  } finally {
    submitLoading.value = false
  }
}

onMounted(fetchAirports)
</script>

<template>
  <div class="admin-page">
    <div class="container py-5">
      <!-- Header -->
      <div class="admin-header mb-4">
        <div>
          <h1 class="admin-title">
            <i class="bi bi-geo-alt me-2"></i>Manage Airports
          </h1>
          <p class="admin-subtitle">Create, edit, and remove airports</p>
        </div>
        <button class="btn-primary" @click="openCreate">
          <i class="bi bi-plus-lg me-2"></i>Add Airport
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
              <th>Code</th>
              <th>Airport Name</th>
              <th>City</th>
              <th>Country</th>
              <th class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="airports.length === 0">
              <td colspan="5" class="empty-row">No airports added yet.</td>
            </tr>
            <tr v-for="airport in airports" :key="airport._id">
              <td><span class="code-badge">{{ airport.code }}</span></td>
              <td class="fw-medium">{{ airport.name }}</td>
              <td>{{ airport.city }}</td>
              <td>{{ airport.country }}</td>
              <td class="text-end">
                <button class="btn-action btn-edit" @click="openEdit(airport)">
                  <i class="bi bi-pencil-fill"></i>
                </button>
                <button class="btn-action btn-delete" @click="confirmDelete(airport)">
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
            {{ modalMode === 'create' ? 'Add New Airport' : 'Edit Airport' }}
          </h4>
          <button class="modal-close" @click="closeModal">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>

        <div class="modal-body-content">
          <div v-if="formError" class="alert-box alert-danger mb-3">
            <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ formError }}
          </div>

          <div class="form-group">
            <label>Airport Name</label>
            <input v-model="form.name" type="text" placeholder="e.g. Ninoy Aquino International Airport" />
          </div>
          <div class="form-group">
            <label>City</label>
            <input v-model="form.city" type="text" placeholder="e.g. Manila" />
          </div>
          <div class="form-group">
            <label>Country</label>
            <input v-model="form.country" type="text" placeholder="e.g. Philippines" />
          </div>
          <div class="form-group">
            <label>IATA Code <span class="label-hint">(3 letters)</span></label>
            <input v-model="form.code" class="text-uppercase-input" type="text" maxlength="3" placeholder="e.g. MNL" />
          </div>
        </div>

        <div class="modal-footer-bar">
          <button class="btn-secondary" @click="closeModal">Cancel</button>
          <button class="btn-primary" :disabled="submitLoading" @click="submitForm">
            <span v-if="submitLoading" class="spinner-border spinner-border-sm me-2"></span>
            {{ modalMode === 'create' ? 'Create Airport' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Delete Confirm Modal -->
    <div v-if="showDeleteConfirm" class="modal-backdrop" @click.self="cancelDelete">
      <div class="modal-box modal-box-sm">
        <div class="modal-header-bar">
          <h4 class="modal-title delete-title">
            <i class="bi bi-exclamation-triangle-fill me-2"></i>Delete Airport
          </h4>
          <button class="modal-close" @click="cancelDelete">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        <div class="modal-body-content">
          <p class="delete-msg">
            Are you sure you want to delete
            <strong>{{ deleteTarget?.name }} ({{ deleteTarget?.code }})</strong>?
            This action cannot be undone.
          </p>
        </div>
        <div class="modal-footer-bar">
          <button class="btn-secondary" @click="cancelDelete">Cancel</button>
          <button class="btn-danger" :disabled="submitLoading" @click="executeDelete">
            <span v-if="submitLoading" class="spinner-border spinner-border-sm me-2"></span>
            Delete Airport
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

