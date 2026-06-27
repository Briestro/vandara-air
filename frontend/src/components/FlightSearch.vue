<script setup>
import '../assets/styles/FlightSearch.css'
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'

const route = useRoute()
const router = useRouter()

const form = ref({
  originCode: '',
  destinationCode: '',
  originCity: '',
  destinationCity: '',
  maxPrice: ''
})

const results = ref([])
const searched = ref(false)
const loading = ref(false)
const error = ref(null)

const errorClass = computed(() =>
  error.value === 'Please Fill The Inputs' ? 'alert-warning' : 'alert-danger'
)

function duration(dep, arr) {
  if (!dep || !arr) return ''
  const [dh, dm] = dep.split(':').map(Number)
  const [ah, am] = arr.split(':').map(Number)
  let mins = (ah * 60 + am) - (dh * 60 + dm)
  if (mins < 0) mins += 24 * 60
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${h}h ${m.toString().padStart(2, '0')}m`
}

async function search() {
  error.value = null
  if (
    !form.value.originCode.trim() &&
    !form.value.destinationCode.trim() &&
    !form.value.originCity.trim() &&
    !form.value.destinationCity.trim() &&
    !form.value.maxPrice.toString().trim()
  ) {
    error.value = 'Please Fill The Inputs'
    searched.value = false
    results.value = []
    return
  }

  loading.value = true
  searched.value = true
  results.value = []

  const params = {}
  if (form.value.originCode) params.originCode = form.value.originCode.toUpperCase()
  if (form.value.destinationCode) params.destinationCode = form.value.destinationCode.toUpperCase()
  if (form.value.originCity) params.originCity = form.value.originCity
  if (form.value.destinationCity) params.destinationCity = form.value.destinationCity
  if (form.value.maxPrice) params.maxPrice = form.value.maxPrice

  try {
    const res = await api.get('/flights/search', { params })
    results.value = res.data.flights
  } catch (err) {
    error.value = 'Search failed. Please try again.'
  } finally {
    loading.value = false
  }
}

async function showAllFlights() {
  error.value = null
  loading.value = true
  searched.value = true
  results.value = []

  try {
    const res = await api.get('/flights/search')
    results.value = res.data.flights
  } catch (err) {
    error.value = 'Search failed. Please try again.'
  } finally {
    loading.value = false
  }
}

function clearForm() {
  form.value = { originCode: '', destinationCode: '', originCity: '', destinationCity: '', maxPrice: '' }
  results.value = []
  searched.value = false
  error.value = null
}

// Pre-fill from query params (e.g. from AirportDetail.vue button)
onMounted(() => {
  if (route.query.originCode) form.value.originCode = route.query.originCode
  if (route.query.destinationCode) form.value.destinationCode = route.query.destinationCode
  if (route.query.originCode || route.query.destinationCode) search()
})
</script>

<template>
  <div class="search-page">
    <!-- Hero Search Section -->
    <div class="hero-section">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1 class="hero-title">Find Your Flight</h1>
        <p class="hero-tagline">Wander Farther with Vandara</p>

        <div class="search-card">
          <div class="search-card-header">
            <i class="bi bi-funnel me-2"></i>Search Filters
          </div>

          <div class="search-card-body">
            <div class="filters-grid">
              <!-- Row 1: Origin -->
              <div class="filter-group">
                <label>
                  <i class="bi bi-airplane me-1"></i>Origin IATA Code
                </label>
                <input
                  v-model="form.originCode"
                  type="text"
                  maxlength="3"
                  placeholder="e.g. MNL"
                  class="filter-input code-input"
                  @keyup.enter="search"
                />
              </div>

              <div class="filter-group">
                <label>
                  <i class="bi bi-building me-1"></i>Origin City
                </label>
                <input
                  v-model="form.originCity"
                  type="text"
                  placeholder="e.g. Manila"
                  class="filter-input"
                  @keyup.enter="search"
                />
              </div>

              <!-- Row 2: Destination -->
              <div class="filter-group">
                <label>
                  <i class="bi bi-geo-alt me-1"></i>Destination IATA Code
                </label>
                <input
                  v-model="form.destinationCode"
                  type="text"
                  maxlength="3"
                  placeholder="e.g. CEB"
                  class="filter-input code-input"
                  @keyup.enter="search"
                />
              </div>

              <div class="filter-group">
                <label>
                  <i class="bi bi-building me-1"></i>Destination City
                </label>
                <input
                  v-model="form.destinationCity"
                  type="text"
                  placeholder="e.g. Cebu"
                  class="filter-input"
                  @keyup.enter="search"
                />
              </div>

              <!-- Row 3: Max Price (full width) -->
              <div class="filter-group filter-group-full">
                <label>
                  <i class="bi bi-tag me-1"></i>Max Price (竄ｱ)
                </label>
                <input
                  v-model="form.maxPrice"
                  type="number"
                  min="0"
                  placeholder="e.g. 5000"
                  class="filter-input"
                  @keyup.enter="search"
                />
              </div>
            </div>

            <!-- Actions -->
            <div class="search-actions">
              <button class="btn-clear" @click="clearForm">
                <i class="bi bi-x-circle me-2"></i>Clear
              </button>
              <button class="btn-show-all" :disabled="loading" @click="showAllFlights">
                <i class="bi bi-list-ul me-2"></i>Show All Flights
              </button>
              <button class="btn-search" :disabled="loading" @click="search">
                <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                <i v-else class="bi bi-search me-2"></i>
                {{ loading ? 'Searching...' : 'Search Flights' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Results Section -->
    <div class="results-section container">

      <!-- Error -->
      <div v-if="error" :class="[`alert-box`, errorClass, 'mb-4']">
        <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ error }}
      </div>

      <!-- Results header -->
      <div v-if="searched && !loading" class="results-header">
        <span v-if="results.length > 0" class="results-count">
          <i class="bi bi-check-circle-fill me-2 text-success"></i>
          Found <strong>{{ results.length }}</strong> flight{{ results.length !== 1 ? 's' : '' }}
        </span>
        <span v-else class="results-count results-none">
          <i class="bi bi-info-circle me-2"></i>No flights found. Try adjusting your filters.
        </span>
      </div>

      <!-- Flight Results -->
      <div v-if="results.length > 0" class="results-list">
        <div
          v-for="flight in results"
          :key="flight._id"
          class="result-card"
          @click="router.push(`/flights/${flight._id}`)"
        >
          <div class="result-flight-no">
            <i class="bi bi-airplane-fill result-plane-icon"></i>
            <span>{{ flight.flightNo }}</span>
          </div>

          <div class="result-route">
            <div class="rr-endpoint">
              <div class="rr-code">{{ flight.originAirportId?.code }}</div>
              <div class="rr-city">{{ flight.originAirportId?.city }}</div>
              <div class="rr-time">{{ flight.departureTime }}</div>
            </div>

            <div class="rr-middle">
              <div class="rr-duration">{{ duration(flight.departureTime, flight.arrivalTime) }}</div>
              <div class="rr-track">
                <div class="rr-dot"></div>
                <div class="rr-line"></div>
                <i class="bi bi-airplane-fill rr-icon"></i>
                <div class="rr-line"></div>
                <div class="rr-dot"></div>
              </div>
              <div class="rr-label">Direct</div>
            </div>

            <div class="rr-endpoint rr-right">
              <div class="rr-code">{{ flight.destinationAirportId?.code }}</div>
              <div class="rr-city">{{ flight.destinationAirportId?.city }}</div>
              <div class="rr-time">{{ flight.arrivalTime }}</div>
            </div>
          </div>

          <div class="result-price">
            <span class="rp-label">from</span>
            <span class="rp-amount">&#8369{{ flight.price?.toLocaleString() }}</span>
            <button class="rp-book-btn" @click.stop="router.push({ path: '/bookings/new', query: { flightId: flight._id, flightNo: flight.flightNo, price: flight.price } })">
              Book <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

