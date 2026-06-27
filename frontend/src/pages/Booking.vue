<template>
  <div class="booking-page py-5">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-8">

          <!-- Hero Card -->
          <div class="brand-banner shadow-lg mb-4">
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-3">
              <div>
                <p class="tagline mb-1">Wander Farther with Vandara</p>
                <h1 class="brand-title mb-2">Confirm Your Flight</h1>
                <p class="flight-id mb-0">
                  Flight ID:
                  <span>{{ flightData.flightNo || flightData.flightId }}</span>
                </p>
              </div>

              <div class="price-badge">
                &#8369;{{ formattedTotal }}
              </div>
            </div>
          </div>

          <!-- Booking Card -->
          <div class="card booking-card border-0 shadow-sm">
            <div class="card-body p-4 p-md-5">

              <div class="section-header mb-4">
                <h3>Passenger Information</h3>
                <p>Please enter the details exactly as shown on the passport.</p>
              </div>

              <!-- Passenger Forms -->
              <div
                v-for="(passenger, index) in passengers"
                :key="index"
                class="passenger-card mb-4"
              >
                <div class="d-flex justify-content-between align-items-center mb-4">
                  <div class="d-flex align-items-center gap-3">
                    <div class="passenger-number">
                      {{ index + 1 }}
                    </div>

                    <div>
                      <h5 class="mb-0 fw-semibold">
                        Passenger {{ index + 1 }}
                      </h5>
                      <small class="text-muted">
                        Traveler Information
                      </small>
                    </div>
                  </div>

                  <button
                    v-if="passengers.length > 1"
                    type="button"
                    class="btn cancel-btn btn-sm"
                    @click="removePassenger(index)"
                  >
                    Remove
                  </button>
                </div>

                <div class="row g-4">
                  <div class="col-md-6">
                    <label class="form-label">First Name</label>
                    <input
                      v-model="passenger.firstName"
                      type="text"
                      class="form-control custom-input"
                      placeholder="Juan"
                      required
                    />
                  </div>

                  <div class="col-md-6">
                    <label class="form-label">Last Name</label>
                    <input
                      v-model="passenger.lastName"
                      type="text"
                      class="form-control custom-input"
                      placeholder="Dela Cruz"
                      required
                    />
                  </div>

                  <div class="col-md-12">
                    <label class="form-label">Passport Number</label>
                    <input
                      v-model="passenger.passportNo"
                      type="text"
                      class="form-control custom-input"
                      placeholder="E.g. A1234567"
                      required
                    />
                  </div>
                </div>
              </div>

              <!-- Add Passenger -->
              <button
                @click="addPassenger"
                type="button"
                class="btn add-btn mb-4"
              >
                + Add Another Passenger
              </button>

              <!-- Summary -->
              <div class="summary-box">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h5 class="mb-1">Total Price</h5>
                    <small>
                      {{ passengers.length }} Passenger(s)
                    </small>
                  </div>

                  <h2 class="total-price mb-0">
                    &#8369;{{ formattedTotal }}
                  </h2>
                </div>

                <button
                  @click="submitBooking"
                  :disabled="isSubmitting"
                  class="btn confirm-btn w-100"
                >
                  <span
                    v-if="isSubmitting"
                    class="spinner-border spinner-border-sm me-2"
                  ></span>

                  Confirm Booking
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import '../assets/styles/Booking.css'
import { ref, computed, onMounted } from 'vue';
import api from '../api';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const isSubmitting = ref(false);
const routePrice = Number(route.query.price);

const flightData = ref({
  flightId: route.query.flightId || 'VAN-778',
  flightNo: route.query.flightNo || null,
  pricePerPerson: Number.isFinite(routePrice) && routePrice > 0 ? routePrice : 2500
});

const passengers = ref([
  { firstName: '', lastName: '', passportNo: '' }
]);

const calculateTotal = computed(() => {
  return passengers.value.length * flightData.value.pricePerPerson;
});

const formattedTotal = computed(() => {
  return calculateTotal.value.toLocaleString();
});

const addPassenger = () => {
  passengers.value.push({
    firstName: '',
    lastName: '',
    passportNo: ''
  });
};

const removePassenger = (index) => {
  if (passengers.value.length <= 1) {
    return;
  }

  passengers.value.splice(index, 1);
};

onMounted(async () => {
  const id = route.params.id;
  if (id) {
    try {
      const res = await api.get(`/bookings/${id}`);
      const booking = res.data.result;

      if (booking) {
        flightData.value.flightId = booking.flightId || flightData.value.flightId;
        flightData.value.flightNo = booking.flightNo || flightData.value.flightNo;
        flightData.value.pricePerPerson = booking.totalPrice && booking.passengers && booking.passengers.length
          ? booking.totalPrice / booking.passengers.length
          : flightData.value.pricePerPerson;

        if (booking.passengers && Array.isArray(booking.passengers) && booking.passengers.length) {
          passengers.value = booking.passengers.map(p => ({
            firstName: p.firstName || '',
            lastName: p.lastName || '',
            passportNo: p.passportNo || ''
          }));
        }
      }
    } catch (err) {
      console.error('Failed to load booking', err);
    }
  }
});

const submitBooking = async () => {
  try {
    isSubmitting.value = true;

    const bookingResponse = await api.post('/bookings/create-booking', {
      flightId: flightData.value.flightId,
      totalPrice: calculateTotal.value
    });

    const bookingId = bookingResponse.data._id || bookingResponse.data.bookingId || bookingResponse.data.booking?._id;
    if (!bookingId) {
      throw new Error('Booking ID was not returned from create-booking');
    }

    await api.post(`/bookings/${bookingId}/passengers`, {
      passengers: passengers.value
    });

    alert("Booking successfully confirmed!");
    router.push(`/bookings/${bookingId}`);

  } catch (err) {
    console.error(err);
    alert("Error creating booking. Please check your login session.");
  } finally {
    isSubmitting.value = false;
  }
};
</script>

