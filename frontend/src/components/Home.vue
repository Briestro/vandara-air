<script setup>
import '../assets/styles/Home.css'
import { computed } from 'vue'
import { useGlobalStore } from '../stores/global'

const { user } = useGlobalStore()
const isSignedIn = computed(() => Boolean(user?.email || user?.token))
</script>

<template>
  <section class="landing-page">
    <div class="landing-hero">
      <div class="hero-copy">
        <span class="eyebrow">Vandara Air</span>
        <h1>Travel smarter with seamless flight search.</h1>
        <p>Discover routes, compare flights, and book the best itinerary with our modern air travel dashboard.</p>

        <div class="hero-actions">
          <router-link class="btn btn-primary" to="/flights/search">Search Flights</router-link>
          <router-link v-if="!isSignedIn" class="btn btn-secondary" to="/login">Sign In</router-link>
        </div>
      </div>

      <div class="hero-panel">
        <div class="panel-card panel-card--top">
          <p class="panel-title">Fast route discovery</p>
          <p>Find the best airports and flights in seconds with smart filtering.</p>
        </div>
        <div class="panel-card panel-card--middle">
          <p class="panel-title">Modern booking flow</p>
          <p>Clear pricing, accessible controls, and instant confirmation details.</p>
        </div>
        <div class="panel-card panel-card--bottom">
          <p class="panel-title">Designed for travelers</p>
          <p>A calm, premium palette built for easy planning and elegant presentation.</p>
        </div>
      </div>
    </div>

    <div class="landing-features">
      <div class="feature-item">
        <strong>Elegant UI</strong>
        <span>Clean layouts inspired by the brand palette of warm sienna, ocean blue, and soft sand.</span>
      </div>
      <div class="feature-item">
        <strong>Responsive design</strong>
        <span>Works smoothly on mobile, tablet, and desktop for every traveler.</span>
      </div>
      <div class="feature-item">
        <strong>Ready to explore</strong>
        <span>Start with a search or login to manage bookings faster than ever.</span>
      </div>
    </div>
  </section>
</template>

