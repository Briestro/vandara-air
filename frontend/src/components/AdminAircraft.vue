<script setup>
import '../assets/styles/AdminAircraft.css'
  import { ref, onMounted } from 'vue'
  import api from '../api'

  const aircrafts = ref([])
  const loading = ref(false)
  const submitLoading = ref(false)

  const error = ref(null)
  const successMsg = ref(null)

  const showModal = ref(false)
  const modalMode = ref('create')

  const deleteTarget = ref(null)
  const showDeleteConfirm = ref(false)

  const form = ref({
    id: '',
    aircraftCode: '',
    model: '',
    totalSeats: ''
  })

  const formError = ref(null)

  async function fetchAircrafts() {
    loading.value = true

    try {
      const res = await api.get('/aircraft')
      aircrafts.value = res.data.data
    } catch {
      error.value = 'Failed to load aircraft.'
    } finally {
      loading.value = false
    }
  }

  function openCreate() {
    form.value = {
      id: '',
      aircraftCode: '',
      model: '',
      totalSeats: ''
    }

    modalMode.value = 'create'
    showModal.value = true
  }

  function openEdit(aircraft) {
    form.value = {
      id: aircraft._id,
      aircraftCode: aircraft.aircraftCode,
      model: aircraft.model,
      totalSeats: aircraft.totalSeats
    }

    modalMode.value = 'edit'
    showModal.value = true
  }

  function closeModal() {
    showModal.value = false
    formError.value = null
  }

  async function submitForm() {
    const payload = {
      aircraftCode: form.value.aircraftCode,
      model: form.value.model,
      totalSeats: Number(form.value.totalSeats)
    }

    try {
      if (modalMode.value === 'create') {
        await api.post('/aircraft/create-aircraft', payload)
        successMsg.value = 'Aircraft created successfully.'
      } else {
        await api.patch(
          `/aircraft/update-aircraft/${form.value.id}`,
          payload
        )
        successMsg.value = 'Aircraft updated successfully.'
      }

      closeModal()
      fetchAircrafts()

    } catch (err) {
      formError.value =
        err.response?.data?.message ||
        'Something went wrong.'
    }
  }

  function confirmDelete(aircraft) {
    deleteTarget.value = aircraft
    showDeleteConfirm.value = true
  }

  function cancelDelete() {
    deleteTarget.value = null
    showDeleteConfirm.value = false
  }

  async function executeDelete() {
    try {
      await api.delete(
        `/aircraft/delete-aircraft/${deleteTarget.value._id}`
      )

      successMsg.value = 'Aircraft deleted successfully.'

      cancelDelete()
      fetchAircrafts()

    } catch (err) {
      error.value =
        err.response?.data?.message ||
        'Failed to delete aircraft.'
    }
  }

  onMounted(fetchAircrafts)
</script>

<template>
  <div class="admin-page">
    <div class="container py-5">

      <div class="admin-header mb-4">
        <div>
          <h1 class="admin-title">Manage Aircraft</h1>
          <p class="admin-subtitle">
            Create, edit and delete aircraft
          </p>
        </div>

        <button class="btn-primary" @click="openCreate">
          Add Aircraft
        </button>
      </div>

      <div v-if="successMsg" class="alert-box alert-success">
        {{ successMsg }}
      </div>

      <div v-if="error" class="alert-box alert-danger">
        {{ error }}
      </div>

      <div v-if="loading">
        Loading...
      </div>

      <table v-else class="admin-table">
        <thead>
          <tr>
            <th>Aircraft Code</th>
            <th>Model</th>
            <th>Total Seats</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="aircraft in aircrafts"
            :key="aircraft._id"
          >
            <td>{{ aircraft.aircraftCode }}</td>
            <td>{{ aircraft.model }}</td>
            <td>{{ aircraft.totalSeats }}</td>

            <td>
              <button
                class="btn-action btn-edit"
                @click="openEdit(aircraft)"
              >
                Edit
              </button>

              <button
                class="btn-action btn-delete"
                @click="confirmDelete(aircraft)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>

    </div>

    <div
      v-if="showModal"
      class="modal-backdrop"
    >
      <div class="modal-box">

        <h3>
          {{ modalMode === 'create'
            ? 'Create Aircraft'
            : 'Edit Aircraft'
          }}
        </h3>

        <div v-if="formError">
          {{ formError }}
        </div>

        <input
          v-model="form.aircraftCode"
          placeholder="Aircraft Code"
        />

        <input
          v-model="form.model"
          placeholder="Model"
        />

        <input
          v-model="form.totalSeats"
          type="number"
          placeholder="Total Seats"
        />

        <button @click="submitForm">
          Save
        </button>

        <button @click="closeModal">
          Cancel
        </button>

      </div>
    </div>

    <div
      v-if="showDeleteConfirm"
      class="modal-backdrop"
    >
      <div class="modal-box">
        <h3>Delete Aircraft?</h3>

        <p>
          {{ deleteTarget?.aircraftCode }}
        </p>

        <button @click="executeDelete">
          Delete
        </button>

        <button @click="cancelDelete">
          Cancel
        </button>
      </div>
    </div>

  </div>
</template>

