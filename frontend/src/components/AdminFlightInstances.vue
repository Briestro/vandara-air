<script setup>
import '../assets/styles/FlightInstances.css'
  import { ref, onMounted } from 'vue'
  import api from '../api'

  const flightInstances = ref([])
  const flights = ref([])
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
    flightId: '',
    aircraftId: '',
    departureDate: '',
    status: 'Scheduled'
  })

  const formError = ref(null)

  async function fetchAll() {
    loading.value = true

    try {
      const [instanceRes, flightRes, aircraftRes] =
        await Promise.all([
          api.get('/flight-instance'),
          api.get('/flights'),
          api.get('/aircraft')
        ])

      flightInstances.value = instanceRes.data.data
      flights.value = flightRes.data.flights
      aircrafts.value = aircraftRes.data.data

    } catch {
      error.value = 'Failed to load data.'
    } finally {
      loading.value = false
    }
  }

  function openCreate() {
    form.value = {
      id: '',
      flightId: '',
      aircraftId: '',
      departureDate: '',
      status: 'Scheduled'
    }

    modalMode.value = 'create'
    showModal.value = true
  }

  function openEdit(instance) {
    form.value = {
      id: instance._id,
      flightId: instance.flightId?._id,
      aircraftId: instance.aircraftId?._id,
      departureDate:
        instance.departureDate?.split('T')[0],
      status: instance.status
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
      flightId: form.value.flightId,
      aircraftId: form.value.aircraftId,
      departureDate: form.value.departureDate,
      status: form.value.status
    }

    try {

      if (modalMode.value === 'create') {

        await api.post(
          '/flight-instance/create-flight-instance',
          payload
        )

        successMsg.value =
          'Flight instance created successfully.'

      } else {

        await api.patch(
          `/flight-instance/update-flight-instance/${form.value.id}`,
          payload
        )

        successMsg.value =
          'Flight instance updated successfully.'
      }

      closeModal()
      fetchAll()

    } catch (err) {

      formError.value =
        err.response?.data?.message ||
        'Something went wrong.'
    }
  }

  function confirmDelete(instance) {
    deleteTarget.value = instance
    showDeleteConfirm.value = true
  }

  function cancelDelete() {
    deleteTarget.value = null
    showDeleteConfirm.value = false
  }

  async function executeDelete() {
    try {

      await api.delete(
        `/flight-instance/delete-flight-instance/${deleteTarget.value._id}`
      )

      successMsg.value =
        'Flight instance deleted successfully.'

      cancelDelete()
      fetchAll()

    } catch (err) {

      error.value =
        err.response?.data?.message ||
        'Failed to delete flight instance.'
    }
  }

  onMounted(fetchAll)
</script>

<template>
  <div class="admin-page">
    <div class="container py-5">

      <div class="admin-header mb-4">
        <div>
          <h1 class="admin-title">
            Manage Flight Instances
          </h1>

          <p class="admin-subtitle">
            Schedule flights with aircraft
          </p>
        </div>

        <button
          class="btn-primary"
          @click="openCreate"
        >
          Add Flight Instance
        </button>
      </div>

      <div
        v-if="successMsg"
        class="alert-box alert-success"
      >
        {{ successMsg }}
      </div>

      <div
        v-if="error"
        class="alert-box alert-danger"
      >
        {{ error }}
      </div>

      <table
        v-if="!loading"
        class="admin-table"
      >
        <thead>
          <tr>
            <th>Flight</th>
            <th>Aircraft</th>
            <th>Departure Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="instance in flightInstances"
            :key="instance._id"
          >
            <td>
              {{ instance.flightId?.flightNo }}
            </td>

            <td>
              {{ instance.aircraftId?.aircraftCode }}
            </td>

            <td>
              {{
                new Date(
                  instance.departureDate
                ).toLocaleDateString()
              }}
            </td>

            <td>
              {{ instance.status }}
            </td>

            <td>
              <button
                class="btn-action btn-edit"
                @click="openEdit(instance)"
              >
                Edit
              </button>

              <button
                class="btn-action btn-delete"
                @click="confirmDelete(instance)"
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
          {{
            modalMode === 'create'
              ? 'Create Flight Instance'
              : 'Edit Flight Instance'
          }}
        </h3>

        <div v-if="formError">
          {{ formError }}
        </div>

        <select v-model="form.flightId">
          <option value="">
            Select Flight
          </option>

          <option
            v-for="flight in flights"
            :key="flight._id"
            :value="flight._id"
          >
            {{ flight.flightNo }}
          </option>
        </select>

        <select v-model="form.aircraftId">
          <option value="">
            Select Aircraft
          </option>

          <option
            v-for="aircraft in aircrafts"
            :key="aircraft._id"
            :value="aircraft._id"
          >
            {{ aircraft.aircraftCode }}
            -
            {{ aircraft.model }}
          </option>
        </select>

        <input
          type="date"
          v-model="form.departureDate"
        />

        <select v-model="form.status">
          <option>Scheduled</option>
          <option>Delayed</option>
          <option>Boarding</option>
          <option>Departed</option>
          <option>Arrived</option>
          <option>Cancelled</option>
        </select>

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
        <h3>
          Delete Flight Instance?
        </h3>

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

