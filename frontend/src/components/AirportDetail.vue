<script setup>
import '../assets/styles/AirportDetail.css'
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'

const route = useRoute()
const router = useRouter()
const airport = ref(null)
const loading = ref(false)
const error = ref(null)

onMounted(async () => {
  loading.value = true
  try {
    const res = await api.get(`/airports/${route.params.id}`)
    airport.value = res.data.airport
  } catch (err) {
    error.value = 'Airport not found.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="detail-page">
    <div class="container py-5">
      <!-- Back Button -->
      <button class="btn-back mb-4" @click="router.push('/airports')">
        <i class="bi bi-arrow-left me-2"></i>Back to Airports
      </button>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-sienna" role="status"></div>
        <p class="mt-3 text-muted">Loading airport details...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="alert-box alert-danger">
        <i class="bi bi-exclamation-triangle-fill me-2"></i>{{ error }}
      </div>

      <!-- Content -->
      <div v-else-if="airport" class="detail-card">
        <div class="detail-header">
          <div class="code-display">{{ airport.code }}</div>
          <div class="header-info">
            <h1 class="detail-name">{{ airport.name }}</h1>
            <p class="detail-location">
              <i class="bi bi-geo-alt-fill me-1"></i>
              {{ airport.city }}, {{ airport.country }}
            </p>
          </div>
        </div>

        <div class="detail-divider"></div>

        <div class="detail-fields">
          <div class="field-row">
            <span class="field-label">
              <i class="bi bi-building me-2"></i>Airport Name
            </span>
            <span class="field-value">{{ airport.name }}</span>
          </div>
          <div class="field-row">
            <span class="field-label">
              <i class="bi bi-pin-map me-2"></i>City
            </span>
            <span class="field-value">{{ airport.city }}</span>
          </div>
          <div class="field-row">
            <span class="field-label">
              <i class="bi bi-globe me-2"></i>Country
            </span>
            <span class="field-value">{{ airport.country }}</span>
          </div>
          <div class="field-row">
            <span class="field-label">
              <i class="bi bi-tag me-2"></i>IATA Code
            </span>
            <span class="field-value code-tag">{{ airport.code }}</span>
          </div>
        </div>

        <div class="detail-footer">
          <button class="btn-search-flights" @click="router.push(`/flights/search?originCode=${airport.code}`)">
            <i class="bi bi-airplane me-2"></i>Search Flights from {{ airport.code }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

