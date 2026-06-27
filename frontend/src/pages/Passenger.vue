<template>
  <div class="booking-page py-5">
    <div class="container">

      <!-- Hero Section -->
      <div class="brand-banner shadow-lg mb-5">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-3">

          <div>
            <p class="tagline mb-1">
              Wander Farther with Vandara
            </p>

            <h1 class="brand-title mb-2">
              My Travel Itinerary
            </h1>

            <p class="hero-subtitle mb-0">
              Review and manage your booked flights
            </p>
          </div>

          <div class="price-badge d-flex align-items-center gap-2">
            {{ bookings.length }}
            <small class="fw-normal">
              Booking(s)
            </small>
          </div>

        </div>
      </div> 

      <!-- Empty State -->
      <div
        v-if="bookings.length === 0"
        class="empty-state shadow-sm"
      >
        <h4>No bookings found</h4>

        <p class="mb-0">
          Start exploring and book your next adventure with Vandara Air.
        </p>
      </div>

      <!-- Booking Cards -->
      <div
        v-for="booking in bookings"
        :key="booking._id"
        class="booking-card shadow-sm mb-4"
      >
        <div class="row align-items-center g-4">

          <!-- Booking Info -->
          <div class="col-lg-8">

            <span
              :class="[
                'status-badge',
                statusClass(booking.status)
              ]"
            >
              {{ booking.status }}
            </span>

            <h4 class="flight-title mt-3 mb-2">
              Booking ID {{ booking._id }}
            </h4>

            <p v-if="user.isAdmin" class="booking-owner mb-1">
              Owner: {{ booking.ownerName || booking.userId }} <small class="text-muted" v-if="booking.ownerEmail">({{ booking.ownerEmail }})</small>
            </p>

            <p class="booking-date mb-0">
              Booked on:
              {{ formatDate(booking.bookingDate) }}
            </p>

          </div>

          <!-- Booking Actions -->
          <div class="col-lg-4 text-lg-end">

            <h2 class="total-price mb-3">
              &#8369;{{ formatPrice(booking.totalPrice) }}
            </h2>

            <div class="d-flex flex-column align-items-end gap-2">
              <router-link
                :to="{ name: 'BookingDetail', params: { id: booking._id } }"
                class="btn btn-outline-primary"
              >
                View
              </router-link>
              <button
                @click="cancelBooking(booking._id)"
                class="btn cancel-btn"
              >
                Cancel Booking
              </button>
            </div>

          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import '../assets/styles/Passenger.css'
import { ref, onMounted } from 'vue';
import api from '../api';
import { useGlobalStore } from '../stores/global';

const globalStore = useGlobalStore();
const user = globalStore.user;

const bookings = ref([]);

const fetchBookings = async () => {
  try {
    const res = await api.get('/bookings');
    bookings.value = res.data?.result || res.data || [];

    if (user.isAdmin) {
      // fetch unique user profiles for owners
      const userIds = [...new Set(bookings.value.map(b => b.userId).filter(Boolean))];
      const userPromises = userIds.map(id =>
        api.get(`/users/${id}`).then(r => ({ id, data: r.data })).catch(() => ({ id, data: null }))
      );

      const usersArr = await Promise.all(userPromises);
      const usersMap = {};
      usersArr.forEach(u => { if (u.data) usersMap[u.id] = u.data; });

      bookings.value = bookings.value.map(b => ({
        ...b,
        ownerName: usersMap[b.userId] ? `${usersMap[b.userId].firstName || ''} ${usersMap[b.userId].lastName || ''}`.trim() : null,
        ownerEmail: usersMap[b.userId]?.email || null,
      }));
    }

  } catch (err) {
    console.error("Failed to load bookings", err);
  }
};

const cancelBooking = async (id) => {
  if (confirm("Are you sure you want to cancel this booking?")) {
    try {
      await api.delete(`/bookings/${id}`);

      bookings.value = bookings.value.filter(
        booking => booking._id !== id
      );

    } catch (err) {
      alert("Error deleting booking");
    }
  }
};

const statusClass = (status) => {
  if (status === 'Confirmed') return 'confirmed';
  if (status === 'Pending') return 'pending';
  return 'secondary';
};

const normalizeLegacyTotalPrice = (price) => {
  const numericPrice = Number(price);
  if (!Number.isFinite(numericPrice)) return 0;
  return numericPrice > 0 && numericPrice < 1000 ? numericPrice * 10 : numericPrice;
};

const formatPrice = (price) =>
  normalizeLegacyTotalPrice(price).toLocaleString();

const formatDate = (date) =>
  new Date(date).toLocaleDateString();

onMounted(fetchBookings);
</script>

