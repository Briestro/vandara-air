<script setup>
const props = defineProps({
  user: {
    type: Object,
    required: true
  },
  busy: {
    type: Boolean,
    default: false
  },
  isCurrentUser: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['promote', 'delete'])

function initials(user) {
  const first = user.firstName?.charAt(0) || ''
  const last = user.lastName?.charAt(0) || ''
  return `${first}${last}`.toUpperCase() || 'U'
}
</script>

<template>
  <article class="user-card">
    <div class="user-card-header">
      <div class="user-avatar">
        {{ initials(user) }}
      </div>

      <div class="user-card-title">
        <h2>{{ user.firstName }} {{ user.lastName }}</h2>
        <span :class="['role-badge', user.isAdmin ? 'role-admin' : 'role-user']">
          {{ user.isAdmin ? 'Admin' : 'User' }}
        </span>
      </div>
    </div>

    <div class="user-card-details">
      <p>
        <i class="bi bi-envelope"></i>
        <span>{{ user.email }}</span>
      </p>
      <p>
        <i class="bi bi-phone"></i>
        <span>{{ user.mobileNo || 'No mobile number' }}</span>
      </p>
      <p>
        <i class="bi bi-fingerprint"></i>
        <span>{{ user._id }}</span>
      </p>
    </div>

    <div class="user-card-actions">
      <button
        class="btn-secondary"
        type="button"
        :disabled="busy || user.isAdmin"
        @click="emit('promote', user)"
      >
        <i class="bi bi-shield-check me-2"></i>
        Promote
      </button>

      <button
        class="btn-danger"
        type="button"
        :disabled="busy || isCurrentUser"
        @click="emit('delete', user)"
      >
        <i class="bi bi-trash-fill me-2"></i>
        Delete
      </button>
    </div>
  </article>
</template>
