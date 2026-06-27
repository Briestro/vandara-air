<script setup>
import '../assets/styles/FlightList.css'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'

const router = useRouter()
const flights = ref([])
const loading = ref(false)
const error = ref(null)

function formatTime(t) {
  if (!t) return '-'
  return t
}

function duration(dep, arr) {
  // Simple HH:mm duration calc
  if (!dep || !arr) return ''
  const [dh, dm] = dep.split(':').map(Number)
  const [ah, am] = arr.split(':').map(Number)
  let mins = (ah * 60 + am) - (dh * 60 + dm)
  if (mins < 0) mins += 24 * 60
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${h}h ${m.toString().padStart(2, '0')}m`
}

onMounted(async () => {
  loading.value = true
  try {
    const res = await api.get('/flights')
    flights.value = res.data.flights
  } catch (err) {
    error.value = 'Failed to load flights.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="flights-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">All Flights</h1>
        <p class="page-subtitle">Browse routes operated by Vandara Air</p>
        <button class="btn-search-link" @click="router.push('/flights/search')">
          <i class="bi bi-search me-2"></i>Search for a specific flight
        </button>
      </div>
    </div>

    <div class="container py-5">
      <!-- Loading -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-sienna" role="status"></div>
        <p class="mt-3 text-muted">Loading flights...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="alert-box alert-danger">
        <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ error }}
      </div>

      <!-- Empty -->
      <div v-else-if="flights.length === 0" class="empty-state">
        <i class="bi bi-airplane empty-icon"></i>
        <p>No flights available at this time.</p>
      </div>

      <!-- Flight Cards -->
      <div v-else class="flights-list">
        <div
          v-for="flight in flights"
          :key="flight._id"
          class="flight-card"
          @click="router.push(`/flights/${flight._id}`)"
        >
          <!-- Flight number badge -->
          <div class="flight-num">
            <i class="bi bi-airplane-fill flight-icon"></i>
            <span>{{ flight.flightNo }}</span>
          </div>

          <!-- Route display -->
          <div class="flight-route">
            <div class="route-endpoint">
              <div class="route-code">{{ flight.originAirportId?.code }}</div>
              <div class="route-city">{{ flight.originAirportId?.city }}</div>
              <div class="route-time">{{ formatTime(flight.departureTime) }}</div>
            </div>

            <div class="route-line">
              <span class="route-duration">{{ duration(flight.departureTime, flight.arrivalTime) }}</span>
              <div class="line-track">
                <div class="line-dot"></div>
                <div class="line-bar"></div>
                <i class="bi bi-airplane-fill line-plane"></i>
                <div class="line-bar"></div>
                <div class="line-dot"></div>
              </div>
              <span class="route-label">Direct</span>
            </div>

            <div class="route-endpoint route-right">
              <div class="route-code">{{ flight.destinationAirportId?.code }}</div>
              <div class="route-city">{{ flight.destinationAirportId?.city }}</div>
              <div class="route-time">{{ formatTime(flight.arrivalTime) }}</div>
            </div>
          </div>

          <!-- Price -->
          <div class="flight-price">
            <span class="price-label">from</span>
            <span class="price-amount">竄ｱ{{ flight.price?.toLocaleString() }}</span>
            <i class="bi bi-arrow-right price-arrow"></i>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

