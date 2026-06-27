import { createRouter, createWebHistory } from 'vue-router'

// Member 2 — Airports & Flights
import AirportList    from '../components/AirportList.vue'
import AirportDetail  from '../components/AirportDetail.vue'
import AdminAirports  from '../components/AdminAirports.vue'
import FlightList     from '../components/FlightList.vue'
import FlightSearch   from '../components/FlightSearch.vue'
import AdminFlights   from '../components/AdminFlights.vue'
import AdminAircraft  from '../components/AdminAircraft.vue'
import AdminFlightInstances from '../components/AdminFlightInstances.vue'
import AdminUsers     from '../components/AdminUsers.vue'

//Member 3 - Aircrafts and Flight Instances
//import Aircraft from '../components/Aircraft.vue'
//import FlightInstances from '../components/FlightInstances.vue'

// Member 4 - Home and Login/Registration
import Home           from '../components/Home.vue'
import Login          from '../components/Login.vue'
import Register       from '../components/Register.vue'
import AdminDashboard from '../components/AdminDashboard.vue'

// import and add routes here

// Bookings and Passengers
import Booking from '../pages/Booking.vue';
import BookingDetail from '../pages/BookingDetail.vue';
import Passenger from '../pages/Passenger.vue';

import ErrorPage from '../pages/ErrorPage.vue'

const routes = [
  // ─── Home & Auth (public) ───────────────────────────
  { path: '/',   name: 'Home',     component: Home },
  { path: '/login',  name: 'Login',    component: Login },
  { path: '/register', name: 'Register', component: Register },

  // ─── Airports (public) ───────────────────────────────
  { path: '/airports',      name: 'AirportList',   component: AirportList },
  { path: '/airports/:id',  name: 'AirportDetail', component: AirportDetail },

  // ─── Flights (public) ────────────────────────────────
  // /flights/search must be listed BEFORE /flights/:id
  { path: '/flights/search', name: 'FlightSearch', component: FlightSearch },
  { path: '/flights',        name: 'FlightList',   component: FlightList },
  { path: '/flights/:id',    name: 'FlightDetail', component: FlightList }, // swap for FlightDetail.vue once built

  // ─── Admin (protected) ───────────────────────────────
  { path: '/admin/dashboard', name: 'AdminDashboard', component: AdminDashboard, meta: { requiresAdmin: true } },
  { path: '/admin/airports', name: 'AdminAirports', component: AdminAirports, meta: { requiresAdmin: true } },
  { path: '/admin/flights',  name: 'AdminFlights',  component: AdminFlights,  meta: { requiresAdmin: true } },
  { path: '/admin/aircraft', name: 'AdminAircraft', component: AdminAircraft, meta: { requiresAdmin: true } },
  { path: '/admin/flight-instances', name: 'AdminFlightInstances', component: AdminFlightInstances, meta: { requiresAdmin: true } },
  { path: '/admin/users', name: 'AdminUsers', component: AdminUsers, meta: { requiresAdmin: true } },

  // ─── Root (home) ─────────────────────────────────────
  // Home is mounted at '/'


  // Bookings and Passengers
  { path: '/bookings/new', name: 'BookingForm', component: Booking },
  { path: '/bookings/:id', name: 'BookingDetail', component: BookingDetail },
  { path: '/bookings', name: 'Bookings', component: Passenger },


  // ─── Aircrafts ───────────────────────────────
  //{ path: '/aircraft', name: 'Aircraft', component: Aircraft, meta: { requiresAdmin: true } },

  // ─── Flight Instances ───────────────────────────────

  //{ path: '/flight-instances', name: 'FlightInstances', component: FlightInstances, meta: { requiresAdmin: true }},


  // ─── Redirect root ───────────────────────────────────
  { path: '/', redirect: '/flights/search' },

  {
    path: '/:pathMatch(.*)*',
    name: 'ErrorPage',
    component: ErrorPage
  }

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Navigation guard for admin routes
router.beforeEach((to, from) => {
  if (to.meta.requiresAdmin) {
    const token = localStorage.getItem('token')
    const isAdmin = localStorage.getItem('isAdmin') === 'true'

    if (!token || !isAdmin) {
      // Redirect to login or home if not admin
      return { path: '/' }
    }
  }
})

export default router
