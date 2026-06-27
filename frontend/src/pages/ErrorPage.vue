<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const errorCode = route.query.code || '404'
const message = route.query.message || 'Page not found'
</script>

<template>
  <section class="error-page">
    <div class="error-card">

      <h1 class="error-code">
        {{ errorCode }}
      </h1>

      <h2 class="error-title">
        {{ message }}
      </h2>

      <p class="error-text">
        The page you’re looking for might have been removed, renamed,
        or is temporarily unavailable.
      </p>

      <div class="error-actions">
        <button class="btn-primary" @click="router.push('/')">
          Go Home
        </button>

        <button class="btn-secondary" @click="router.back()">
          Go Back
        </button>
      </div>

    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');

.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #FCF9F5;
  font-family: 'Poppins', sans-serif;
}

.error-card {
  background: #F2F2F2;
  padding: 50px;
  border-radius: 18px;
  text-align: center;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
  border-top: 6px solid #4682B4;
}

.error-code {
  font-family: 'Montserrat', sans-serif;
  font-size: 6rem;
  font-weight: 700;
  color: #A0522B;
  margin: 0;
}

.error-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.8rem;
  font-weight: 600;
  color: #2D2D2D;
  margin: 10px 0;
}

.error-text {
  font-size: 1rem;
  color: #2D2D2D;
  opacity: 0.75;
  margin-bottom: 25px;
}

.error-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.btn-primary {
  background: #4682B4;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: 0.3s;
}

.btn-primary:hover {
  background: #3a6f99;
}

.btn-secondary {
  background: transparent;
  border: 2px solid #A0522B;
  color: #A0522B;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: 0.3s;
}

.btn-secondary:hover {
  background: #A0522B;
  color: white;
}
</style>