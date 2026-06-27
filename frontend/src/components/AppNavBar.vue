<script setup>
import { useRouter } from 'vue-router'
import { useGlobalStore } from "../stores/global";

const router = useRouter();
const globalStore = useGlobalStore();
const { user, logout } = globalStore;

function handleLogout() {
  logout();
  router.push({ name: 'Home' });
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark app-navbar">
    <div class="container-fluid">
      <router-link class="navbar-brand app-navbar-brand brand-wrapper" :to="{ name: 'Home' }">

        <img class="brand-logo" src="../../public/Vandara Air Round.png" alt="Vandara Air Logo" />

        <span>Vandara Air</span>

      </router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link class="nav-link" :to="{ name: 'FlightSearch' }">Search Flights</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" :to="{ name: 'AirportList' }">Airports</router-link>
          </li>
          <li class="nav-item" v-if="user.isAdmin">
            <router-link class="nav-link" to="/admin/dashboard">Admin Dashboard</router-link>
          </li>
          <li class="nav-item" v-if="!user.email">
            <router-link class="nav-link" :to="{ name: 'Login' }">Login</router-link>
          </li>
          <li class="nav-item" v-if="!user.email">
            <router-link class="nav-link" :to="{ name: 'Register' }">Register</router-link>
          </li>
          <li class="nav-item" v-if="user.email">
            <router-link class="nav-link" :to="{ name: 'Bookings' }">{{ user.isAdmin ? 'Bookings' : 'My Bookings' }}</router-link>
          </li>
          <li class="nav-item" v-if="user.email">
            <a href="#" class="nav-link" @click.prevent="handleLogout">Logout</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
