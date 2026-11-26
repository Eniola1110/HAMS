<script setup>
</script>

<template>
  <div class="auth-container">

    <!-- Left Branding Section -->
    <div class="auth-branding">

      <div class="brand-logo">
        <i class="fa-solid fa-building-columns"></i>
        <span>HAMS</span>
      </div>

      <div class="branding-content">
        <h1>Find Your Place.<br />Feel at Home.</h1>

        <p>
          Welcome to the Hostel Allocation Management System.
          A smarter way to manage your campus accommodation.
        </p>

        <div class="branding-features">
          <div>
            <i class="fa-solid fa-check-circle"></i>
            Easy hostel applications
          </div>

          <div>
            <i class="fa-solid fa-check-circle"></i>
            Transparent allocation process
          </div>

          <div>
            <i class="fa-solid fa-check-circle"></i>
            Convenient application tracking
          </div>
        </div>
      </div>

      <div class="branding-footer">
        &copy; 2026 HAMS. All rights reserved.
      </div>

    </div>

    <!-- Right Authentication Section -->
    <div class="auth-form-section">

      <div class="auth-form-wrapper">
        <router-view />
      </div>

    </div>

  </div>
</template>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

/* Branding section */
.auth-branding {
  background: var(--primary-color);
  color: white;
  padding: 45px 55px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 25px;
  font-weight: 700;
}

.brand-logo i {
  color: #2dd4bf;
  font-size: 30px;
}

.branding-content {
  max-width: 480px;
}

.branding-content h1 {
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 20px;
}

.branding-content p {
  color: #cbd5e1;
  font-size: 15px;
  line-height: 1.8;
}

.branding-features {
  margin-top: 35px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.branding-features div {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #e2e8f0;
}

.branding-features i {
  color: #2dd4bf;
}

.branding-footer {
  color: #94a3b8;
  font-size: 12px;
}

/* Authentication form section */
.auth-form-section {
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 25px;
}

.auth-form-wrapper {
  width: 100%;
  max-width: 430px;
}

/* Responsive design */
@media (max-width: 768px) {
  .auth-container {
    grid-template-columns: 1fr;
  }

  .auth-branding {
    padding: 30px 25px;
    gap: 35px;
  }

  .branding-content h1 {
    font-size: 32px;
  }

  .branding-footer {
    margin-top: 10px;
  }

  .auth-form-section {
    padding: 45px 20px;
  }
}
</style>
