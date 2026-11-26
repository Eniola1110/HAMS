
<script setup>
import { useAuthStore } from '../../stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  authStore.logout()
  router.push('/admin/login')
}
</script>

<template>
  <div class="container py-5">
    <div class="hams-card">
      <h2>Administrator Dashboard</h2>

      <p>
        Welcome,
        {{ authStore.user?.username || authStore.user?.first_name || 'Administrator' }}!
      </p>

      <p>You have successfully logged into the HAMS administrator portal.</p>

      <button class="btn btn-primary" @click="handleLogout">
        Logout
      </button>
    </div>
  </div>
</template>
