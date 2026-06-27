<script setup>
import '../assets/styles/AdminDashboard.css'
</script>

<template>
  <section class="admin-dashboard-page">
    <div class="dashboard-panel">
      <div class="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Access airport, flight, and booking management tools with admin privileges.</p>
      </div>

      <div class="dashboard-links">
        <router-link class="dashboard-card" to="/admin/flights">
          <strong>Flights</strong>
          <span>Open the flights admin tool to add, edit, or remove routes.</span>
        </router-link>

        <router-link class="dashboard-card" to="/admin/flight-instances">
          <strong>Flight Instances</strong>
          <span>Open the flight instance admin tool to schedule flights.</span>
        </router-link>

        <router-link class="dashboard-card" to="/admin/users">
          <strong>Users</strong>
          <span>Open the user admin panel to manage accounts and roles.</span>
        </router-link>

        <router-link class="dashboard-card" to="/admin/aircraft">
          <strong>Aircraft</strong>
          <span>Open the aircraft admin tool to add, update, or remove fleet entries.</span>
        </router-link>

        <router-link class="dashboard-card" to="/admin/airports">
          <strong>Airports</strong>
          <span>Open the airports admin tool to manage airport data.</span>
        </router-link>
      </div>
    </div>
  </section>
</template>

