<template>
  <div class="booking-detail-page py-5">
    <div class="container">
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-secondary" role="status"></div>
        <p class="mt-3 mb-0">Loading booking details...</p>
      </div>

      <div v-else-if="error" class="alert alert-danger">
        {{ error }}
      </div>

      <div v-else class="card booking-card border-0 shadow-sm">
        <div class="card-body p-4 p-md-5">
          <div class="section-header mb-4">
            <h3>Booking Details</h3>
            <p>Review the booking details below.</p>
          </div>

          <div class="mb-4">
            <div class="d-flex flex-wrap justify-content-between gap-3">
              <div>
                <div class="text-muted small text-uppercase mb-1">Booking ID</div>
                <div class="h6 mb-0">{{ booking._id }}</div>
              </div>

              <div>
                <div class="text-muted small text-uppercase mb-1">Status</div>
                <div class="badge bg-success text-uppercase">{{ booking.status }}</div>
              </div>
            </div>
          </div>

          <div class="row g-4 mb-4">
            <div class="col-md-4">
              <div class="border rounded-3 p-3 bg-light h-100">
                <div class="text-uppercase small text-muted mb-2">Flight ID</div>
                <div class="h5 mb-0">{{ booking.flightId }}</div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="border rounded-3 p-3 bg-light h-100">
                <div class="text-uppercase small text-muted mb-2">Total Price</div>
                <div class="h5 mb-0">&#8369;{{ formattedTotalPrice }}</div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="border rounded-3 p-3 bg-light h-100">
                <div class="text-uppercase small text-muted mb-2">Booked On</div>
                <div class="h5 mb-0">{{ formattedDate }}</div>
              </div>
            </div>
          </div>

          <div class="mb-4">
            <h5 class="mb-3">Passengers</h5>
            <div v-if="passengerList.length">
              <div
                v-for="(passenger, index) in passengerList"
                :key="index"
                class="border rounded-3 p-3 mb-3 booking-passenger-card"
              >
                <div class="fw-semibold mb-1">Passenger {{ index + 1 }}</div>
                <div>{{ passenger.firstName }} {{ passenger.lastName }}</div>
                <div v-if="passenger.passportNo" class="text-muted small mb-1">Passport: {{ passenger.passportNo }}</div>
              </div>
            </div>
            <div v-else class="text-muted">No passenger details available.</div>
          </div>

          <button class="btn btn-secondary" @click="goBack">
            Back to My Bookings
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import '../assets/styles/Booking.css'
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGlobalStore } from '../stores/global'
import api from '../api'

const globalStore = useGlobalStore()
const route = useRoute()
const router = useRouter()
const loading = ref(true)
const error = ref(null)
const booking = ref({})
const ownerName = ref('')

const currentUserId = computed(() => {
  return globalStore.user.id || JSON.parse(localStorage.getItem('user') || '{}').id || JSON.parse(localStorage.getItem('user') || '{}')._id || null
})

const passengerList = computed(() => {
  if (booking.value.passengers?.length) {
    return booking.value.passengers
  }

  if (booking.value.userId) {
    const isCurrentUser = currentUserId.value && booking.value.userId === currentUserId.value
    const name = ownerName.value || (isCurrentUser ? `${globalStore.user.firstName || ''} ${globalStore.user.lastName || ''}`.trim() : 'Booking Owner')
    return [{
      firstName: isCurrentUser ? (name || 'You') : name,
      lastName: '',
      isDefaultUser: true,
    }]
  }

  return []
})

const formattedDate = computed(() => {
  if (!booking.value?.bookingDate) return 'N/A'
  return new Date(booking.value.bookingDate).toLocaleString()
})

const normalizeLegacyTotalPrice = (price) => {
  const numericPrice = Number(price)
  if (!Number.isFinite(numericPrice)) return 0
  return numericPrice > 0 && numericPrice < 1000 ? numericPrice * 10 : numericPrice
}

const formattedTotalPrice = computed(() => {
  return normalizeLegacyTotalPrice(booking.value.totalPrice).toLocaleString()
})

const loadBooking = async () => {
  const id = route.params.id
  if (!id) {
    error.value = 'Booking ID is required.'
    loading.value = false
    return
  }

  try {
    const res = await api.get(`/bookings/${id}`)
    booking.value = res.data.result || res.data.booking || {}

    if (booking.value.userId) {
      const isCurrentUser = currentUserId.value && booking.value.userId === currentUserId.value
      if (isCurrentUser) {
        ownerName.value = `${globalStore.user.firstName || ''} ${globalStore.user.lastName || ''}`.trim() || globalStore.user.email || 'You'
      } else {
        try {
          const userRes = await api.get(`/users/${booking.value.userId}`)
          ownerName.value = `${userRes.data.firstName || ''} ${userRes.data.lastName || ''}`.trim() || userRes.data.email || 'Booking Owner'
        } catch {
          ownerName.value = 'Booking Owner'
        }
      }
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load booking details.'
  } finally {
    loading.value = false
  }
}

const goBack = () => router.push({ name: 'Bookings' })

onMounted(loadBooking)
</script>
