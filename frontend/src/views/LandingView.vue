<script setup>
</script>

<template>
  <div class="landing-page">
    <div class="landing-content">

      <!-- HAMS Branding -->
      <div class="brand-section">
        <div class="brand-icon">
          <i class="fas fa-building"></i>
        </div>

        <h1>HAMS</h1>
        <p class="brand-subtitle">
          Hostel Allocation Management System
        </p>
      </div>

      <!-- Welcome Message -->
      <div class="welcome-section">
        <h2>Welcome to HAMS</h2>
        <p>
          A simple and convenient platform for managing
          student accommodation and hostel allocation.
        </p>
        <h5>Select your portal to continue</h5>
      </div>

      <!-- Portal Cards -->
      <div class="portal-container">

        <!-- Student Portal -->
        <div class="portal-card">
          <div class="portal-icon student-icon">
            <i class="fas fa-graduation-cap"></i>
          </div>

          <h3>Student Portal</h3>

          <p>
            Access your student account, view available
            hostels and manage your accommodation application.
          </p>

          <router-link to="/login" class="btn btn-primary w-100">
            Student Login
            <i class="fas fa-arrow-right ms-2"></i>
          </router-link>
        </div>

        <!-- Admin Portal -->
        <div class="portal-card">
          <div class="portal-icon admin-icon">
            <i class="fas fa-user-shield"></i>
          </div>

          <h3>Administrator Portal</h3>

          <p>
            Manage hostels, rooms and student accommodation
            applications from the administrative portal.
          </p>

          <router-link
            to="/admin/login"
            class="btn btn-secondary w-100"
          >
            Admin Login
            <i class="fas fa-arrow-right ms-2"></i>
          </router-link>
        </div>

      </div>

      <div class="landing-footer">
        <p>HAMS &copy; 2026. All rights reserved.</p>
      </div>

    </div>
  </div>
</template>

<style scoped>
.landing-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 45px 20px;
  background: var(--background-color);
}

.landing-content {
  width: 100%;
  max-width: 950px;
}

.brand-section {
  text-align: center;
  margin-bottom: 35px;
}

.brand-icon {
  width: 65px;
  height: 65px;
  margin: 0 auto 12px;
  border-radius: 18px;
  background: var(--primary-color);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 27px;
}

.brand-section h1 {
  color: var(--primary-color);
  font-size: 34px;
  font-weight: 800;
  letter-spacing: 2px;
  margin: 0;
}

.brand-subtitle {
  color: var(--text-secondary);
  margin-top: 5px;
  /* font-size: 14px; */
}

.welcome-section {
  text-align: center;
  margin-bottom: 35px;
}

.welcome-section h2 {
  color: var(--primary-color);
  font-size: 27px;
  font-weight: 700;
}

.welcome-section p {
  max-width: 570px;
  margin: 10px auto 22px;
  color: var(--text-secondary);
  line-height: 1.7;
}

.welcome-section h5 {
  color: var(--text-primary);
  font-size: 15px;
  font-weight: 600;
}

.portal-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.portal-card {
  background: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  box-shadow: var(--card-shadow);
  padding: 32px;
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.portal-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.09);
}

.portal-icon {
  width: 65px;
  height: 65px;
  margin: 0 auto 20px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 27px;
}

.student-icon {
  background: #e8f0fb;
  color: var(--primary-color);
}

.admin-icon {
  background: var(--secondary-light);
  color: var(--secondary-color);
}

.portal-card h3 {
  color: var(--primary-color);
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 12px;
}

.portal-card p {
  color: var(--text-secondary);
  line-height: 1.7;
  min-height: 72px;
  margin-bottom: 22px;
}

.portal-card .btn {
  padding: 11px;
  font-weight: 600;
}

.landing-footer {
  text-align: center;
  margin-top: 35px;
  color: var(--text-secondary);
  font-size: 12px;
}

@media (max-width: 650px) {
  .portal-container {
    grid-template-columns: 1fr;
  }

  .portal-card {
    padding: 26px 22px;
  }

  .portal-card p {
    min-height: auto;
  }

  .welcome-section h2 {
    font-size: 23px;
  }
}
</style>