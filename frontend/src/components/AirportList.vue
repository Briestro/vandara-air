<script setup>
import '../assets/styles/AirportList.css'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'

const router = useRouter()
const airports = ref([])
const loading = ref(false)
const error = ref(null)
const search = ref('')

const filtered = computed(() => {
  if (!search.value) return airports.value
  const q = search.value.toLowerCase()
  return airports.value.filter(a =>
    a.name.toLowerCase().includes(q) ||
    a.city.toLowerCase().includes(q) ||
    a.country.toLowerCase().includes(q) ||
    a.code.toLowerCase().includes(q)
  )
})

onMounted(async () => {
  loading.value = true
  try {
    const res = await api.get('/airports/')
    airports.value = res.data.airports
  } catch (err) {
    error.value = 'Failed to load airports.'
  } finally {
    loading.value = false
  }
})
</script>

<script>
import { computed } from 'vue'
</script>

<template>
  <div class="airports-page">
    <!-- Page Header -->
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">Airports</h1>
        <p class="page-subtitle">Browse all airports served by Vandara Air</p>
      </div>
    </div>

    <div class="container py-5">
      <!-- Search Bar -->
      <div class="search-wrapper mb-4">
        <div class="search-box">
          <i class="bi bi-search search-icon"></i>
          <input
            v-model="search"
            type="text"
            class="search-input"
            placeholder="Search by name, city, country, or IATA code..."
          />
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-sienna" role="status"></div>
        <p class="mt-3 text-muted">Loading airports...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="alert-box alert-danger">
        <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ error }}
      </div>

      <!-- Empty -->
      <div v-else-if="filtered.length === 0" class="empty-state">
        <i class="bi bi-geo-alt empty-icon"></i>
        <p>No airports found matching your search.</p>
      </div>

      <!-- Airport Grid -->
      <div v-else class="airports-grid">
        <div
          v-for="airport in filtered"
          :key="airport._id"
          class="airport-card"
          @click="router.push(`/airports/${airport._id}`)"
        >
          <div class="airport-code-badge">{{ airport.code }}</div>
          <div class="airport-info">
            <h5 class="airport-name">{{ airport.name }}</h5>
            <p class="airport-location">
              <i class="bi bi-geo-alt-fill me-1"></i>
              {{ airport.city }}, {{ airport.country }}
            </p>
          </div>
          <i class="bi bi-arrow-right airport-arrow"></i>
        </div>
      </div>
    </div>
  </div>
</template>

