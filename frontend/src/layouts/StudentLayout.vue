<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const router = useRouter()
const authStore = useAuthStore()

const menuOpen = ref(false)

const studentName = computed(() => {
  const user = authStore.user
  return user
    ? `${user.first_name || ''} ${user.surname || ''}`.trim()
    : 'Student'
})

const logout = () => {
  authStore.logout()
  router.replace('/login')
}
</script>

<template>
  <div class="student-layout">
    <aside class="sidebar" :class="{ 'sidebar-open': menuOpen }">
      <div class="sidebar-brand">
        <div class="brand-icon">H</div>
        <div>
          <h5>HAMS</h5>
          <small>Student Portal</small>
        </div>
      </div>

      <div class="sidebar-section">MAIN MENU</div>

      <nav class="sidebar-nav">
        <RouterLink
          to="/student/dashboard"
          class="sidebar-link"
          @click="menuOpen = false"
        >
          <span class="nav-icon">⌂</span>
          Dashboard
        </RouterLink>

        <RouterLink
          to="/student/apply"
          class="sidebar-link"
          @click="menuOpen = false"
        >
          <span class="nav-icon">＋</span>
          Apply for Hostel
        </RouterLink>

        <RouterLink
          to="/student/applications"
          class="sidebar-link"
          @click="menuOpen = false"
        >
          <span class="nav-icon">▤</span>
          My Applications
        </RouterLink>

        <RouterLink
          to="/student/profile"
          class="sidebar-link"
          @click="menuOpen = false"
        >
          <span class="nav-icon">◉</span>
          My Profile
        </RouterLink>
      </nav>

      <div class="sidebar-bottom">
        <button class="logout-button" @click="logout">
          <span class="nav-icon">↪</span>
          Logout
        </button>
      </div>
    </aside>

    <div
      v-if="menuOpen"
      class="sidebar-overlay"
      @click="menuOpen = false"
    ></div>

    <div class="student-main">
      <header class="topbar">
        <button
          class="menu-toggle"
          type="button"
          @click="menuOpen = !menuOpen"
        >
          ☰
        </button>

        <div class="topbar-title">
          <span>Student Portal</span>
          <small>Hostel Allocation Management System</small>
        </div>

        <div class="topbar-user">
          <div class="user-avatar">
            {{ studentName.charAt(0).toUpperCase() }}
          </div>
          <div class="user-details">
            <strong>{{ studentName }}</strong>
            <small>Student</small>
          </div>
        </div>
      </header>

      <main class="page-content">
        <RouterView />
      </main>

      <footer class="student-footer">
        HAMS &copy; {{ new Date().getFullYear() }}. All rights reserved.
      </footer>
    </div>
  </div>
</template>

<style scoped>
.student-layout {
  min-height: 100vh;
  display: flex;
  background: var(--background-color);
}

.sidebar {
  width: 250px;
  min-height: 100vh;
  background: var(--primary-color);
  color: white;
  display: flex;
  flex-direction: column;
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 1000;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 25px 22px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.brand-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: var(--secondary-color);
  font-size: 22px;
  font-weight: 700;
}

.sidebar-brand h5 {
  margin: 0;
  font-weight: 700;
  letter-spacing: 1px;
}

.sidebar-brand small,
.topbar-title small,
.user-details small {
  display: block;
  color: #cbd5e1;
  font-size: 11px;
  margin-top: 3px;
}

.sidebar-section {
  padding: 28px 22px 12px;
  color: #94a3b8;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.2px;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0 12px;
}

.sidebar-link,
.logout-button {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  color: #cbd5e1;
  font-size: 13px;
  transition: 0.2s;
  text-decoration: none;
}

.sidebar-link:hover,
.sidebar-link.router-link-active {
  background: rgba(255, 255, 255, 0.12);
  color: white;
}

.sidebar-link.router-link-active {
  border-left: 3px solid var(--secondary-color);
}

.nav-icon {
  width: 20px;
  text-align: center;
  font-size: 18px;
}

.sidebar-bottom {
  margin-top: auto;
  padding: 18px 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.logout-button {
  width: 100%;
  background: transparent;
  border: 0;
  cursor: pointer;
  text-align: left;
}

.logout-button:hover {
  background: rgba(255, 255, 255, 0.12);
  color: white;
}

.student-main {
  width: calc(100% - 250px);
  min-height: 100vh;
  margin-left: 250px;
  display: flex;
  flex-direction: column;
}

.topbar {
  min-height: 76px;
  padding: 12px 30px;
  background: white;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.topbar-title {
  font-weight: 700;
  color: var(--primary-color);
}

.topbar-title small {
  color: var(--text-secondary);
  font-weight: 400;
}

.topbar-user {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--secondary-light);
  color: var(--secondary-color);
  font-weight: 700;
}

.user-details strong {
  display: block;
  font-size: 12px;
}

.user-details small {
  color: var(--text-secondary);
}

.page-content {
  flex: 1;
  padding: 30px;
}

.student-footer {
  padding: 16px 30px;
  color: var(--text-secondary);
  font-size: 11px;
  border-top: 1px solid var(--border-color);
  background: white;
}

.menu-toggle {
  display: none;
  border: 0;
  background: transparent;
  color: var(--primary-color);
  font-size: 22px;
}

.sidebar-overlay {
  display: none;
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform 0.25s ease;
  }

  .sidebar.sidebar-open {
    transform: translateX(0);
  }

  .sidebar-overlay {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.45);
    z-index: 999;
  }

  .student-main {
    width: 100%;
    margin-left: 0;
  }

  .menu-toggle {
    display: block;
  }

  .topbar {
    padding: 12px 16px;
    gap: 12px;
  }

  .topbar-title {
    flex: 1;
    font-size: 12px;
  }

  .topbar-title small {
    font-size: 9px;
  }

  .user-details {
    display: none;
  }

  .page-content {
    padding: 20px 15px;
  }
}
</style>