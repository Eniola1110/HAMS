
<script setup>
import { ref } from 'vue'
import { useRouter, useRoute, RouterLink, RouterView } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const menuOpen = ref(false)

const adminName = authStore.user?.full_name || 'Administrator'

const logout = () => {
  authStore.logout()
  router.replace('/admin/login')
}
</script>

<template>
  <div class="admin-layout">
    <div
      v-if="menuOpen"
      class="sidebar-overlay"
      @click="menuOpen = false"
    ></div>

    <aside class="admin-sidebar" :class="{ 'sidebar-open': menuOpen }">
      <div class="sidebar-brand">
        <h4>HAMS<span>.</span></h4>
        <small>Admin Portal</small>
      </div>

      <div class="sidebar-section">MAIN MENU</div>

      <nav class="sidebar-nav">
        <RouterLink
          to="/admin/dashboard"
          :class="{ active: route.path === '/admin/dashboard' }"
          @click="menuOpen = false"
        >
          <i class="fa-solid fa-chart-pie"></i>
          Dashboard
        </RouterLink>

        <RouterLink
          to="/admin/applications"
          :class="{ active: route.path === '/admin/applications' }"
          @click="menuOpen = false"
        >
          <i class="fa-solid fa-file-lines"></i>
          Applications
        </RouterLink>

        <RouterLink
          to="/admin/hostels"
          :class="{ active: route.path === '/admin/hostels' }"
          @click="menuOpen = false"
        >
          <i class="fa-solid fa-building"></i>
          Hostels
        </RouterLink>

        <RouterLink
          to="/admin/rooms"
          :class="{ active: route.path === '/admin/rooms' }"
          @click="menuOpen = false"
        >
          <i class="fa-solid fa-door-open"></i>
          Rooms
        </RouterLink>
      </nav>

      <div class="sidebar-section">ACCOUNT</div>

      <nav class="sidebar-nav">
        <RouterLink
          to="/admin/profile"
          :class="{ active: route.path === '/admin/profile' }"
          @click="menuOpen = false"
        >
          <i class="fa-solid fa-user"></i>
          My Profile
        </RouterLink>

        <button class="logout-link" @click="logout">
          <i class="fa-solid fa-right-from-bracket"></i>
          Logout
        </button>
      </nav>

      <div class="sidebar-footer">
        <div class="admin-avatar">A</div>
        <div>
          <strong>{{ adminName }}</strong>
          <small>System Administrator</small>
        </div>
      </div>
    </aside>

    <main class="admin-main">
      <header class="admin-topbar">
        <button class="menu-toggle" @click="menuOpen = !menuOpen">
          <i class="fa-solid fa-bars"></i>
        </button>

        <div>
          <strong>Administration</strong>
          <small>Hostel Allocation Management System</small>
        </div>

        <div class="topbar-admin">
          <i class="fa-solid fa-user-shield"></i>
          <span>Admin</span>
        </div>
      </header>

      <section class="admin-content">
        <RouterView />
      </section>
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  min-height: 100vh;
  display: flex;
  background: var(--background-color);
}

.admin-sidebar {
  width: 250px;
  background: var(--primary-color);
  color: white;
  min-height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  z-index: 1000;
}

.sidebar-brand {
  padding: 28px 25px;
  border-bottom: 1px solid rgba(255,255,255,.1);
}

.sidebar-brand h4 {
  font-weight: 800;
  margin: 0;
  letter-spacing: 1px;
}

.sidebar-brand h4 span {
  color: #2dd4bf;
}

.sidebar-brand small,
.sidebar-section {
  color: #aabbd0;
}

.sidebar-section {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  padding: 25px 25px 10px;
}

.sidebar-nav {
  padding: 0 12px;
  display: grid;
  gap: 5px;
}

.sidebar-nav a,
.logout-link {
  color: #d5e0ed;
  padding: 12px 14px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 13px;
  font-size: 13px;
  text-decoration: none;
  border: 0;
  background: transparent;
  width: 100%;
  text-align: left;
}

.sidebar-nav a:hover,
.sidebar-nav a.active {
  background: var(--primary-light);
  color: white;
}

.sidebar-nav a.active {
  border-left: 3px solid #2dd4bf;
}

.logout-link:hover {
  background: rgba(255,255,255,.1);
  color: white;
}

.sidebar-footer {
  margin-top: auto;
  padding: 20px;
  border-top: 1px solid rgba(255,255,255,.1);
  display: flex;
  align-items: center;
  gap: 12px;
}

.sidebar-footer strong,
.sidebar-footer small {
  display: block;
  font-size: 12px;
}

.sidebar-footer small {
  color: #aabbd0;
  margin-top: 3px;
}

.admin-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--secondary-color);
  display: grid;
  place-items: center;
  font-weight: bold;
}

.admin-main {
  margin-left: 250px;
  width: calc(100% - 250px);
  min-width: 0;
}

.admin-topbar {
  height: 72px;
  background: white;
  border-bottom: 1px solid var(--border-color);
  padding: 0 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.admin-topbar strong,
.admin-topbar small {
  display: block;
}

.admin-topbar strong {
  font-size: 14px;
}

.admin-topbar small {
  color: var(--text-secondary);
  font-size: 11px;
  margin-top: 3px;
}

.topbar-admin {
  color: var(--primary-color);
  display: flex;
  gap: 9px;
  align-items: center;
  font-size: 13px;
}

.admin-content {
  padding: 30px;
}

.menu-toggle {
  display: none;
  border: 0;
  background: none;
  font-size: 20px;
  color: var(--primary-color);
}

.sidebar-overlay {
  display: none;
}

@media (max-width: 768px) {
  .admin-sidebar {
    transform: translateX(-100%);
    transition: transform .25s ease;
  }

  .admin-sidebar.sidebar-open {
    transform: translateX(0);
  }

  .sidebar-overlay {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.4);
    z-index: 999;
  }

  .admin-main {
    margin-left: 0;
    width: 100%;
  }

  .admin-topbar {
    padding: 0 16px;
    gap: 12px;
    justify-content: flex-start;
  }

  .menu-toggle {
    display: block;
  }

  .topbar-admin {
    margin-left: auto;
  }

  .admin-content {
    padding: 18px 14px;
  }
}
</style>
