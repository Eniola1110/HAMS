
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

import LandingView from '../views/LandingView.vue'
import AuthLayout from '../layouts/AuthLayout.vue'
import LoginView from '../views/auth/LoginView.vue'
import RegisterView from '../views/auth/RegisterView.vue'
import AdminLogin from '../views/auth/AdminLoginView.vue'
import StudentDashboard from '../views/student/StudentDashboard.vue'
import StudentLayout from '../layouts/StudentLayout.vue'
import ApplyHostel from '../views/student/ApplyHostel.vue'
import ApplicationHistory from '../views/student/ApplicationHistory.vue'
import StudentProfile from '../views/student/StudentProfile.vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import AdminDashboard from '../views/admin/AdminDashboard.vue'
import AdminApplications from '../views/admin/AdminApplications.vue'
import AdminHostels from '../views/admin/AdminHostels.vue'
import AdminRooms from '../views/admin/AdminRooms.vue'
import AdminProfile from '../views/admin/AdminProfile.vue'

const routes = [
  // Landing page
  {
    path: '/',
    name: 'Landing',
    component: LandingView
  },

  // Student login
  {
    path: '/login',
    component: AuthLayout,
    meta: { guestOnly: true },
    children: [
      {
        path: '',
        name: 'Login',
        component: LoginView
      }
    ]
  },

  // Student registration
  {
    path: '/register',
    component: AuthLayout,
    meta: { guestOnly: true },
    children: [
      {
        path: '',
        name: 'Register',
        component: RegisterView
      }
    ]
  },

  // Admin login
  {
    path: '/admin/login',
    component: AuthLayout,
    meta: { guestOnly: true },
    children: [
      {
        path: '',
        name: 'AdminLogin',
        component: AdminLogin
      }
    ]
  },

  // Student dashboard
  {
  path: '/student',
  component: StudentLayout,
  meta: {
    requiresAuth: true,
    allowedRoles: ['student']
  },
  children: [
    {
      path: '',
      redirect: '/student/dashboard'
    },
    {
      path: 'dashboard',
      name: 'StudentDashboard',
      component: StudentDashboard
    },
    {
      path: 'apply',
      name: 'ApplyHostel',
      component: ApplyHostel
    },
    {
      path: 'applications',
      name: 'StudentApplications',
      component: ApplicationHistory
    },
    {
      path: 'profile',
      name: 'StudentProfile',
      component: StudentProfile
    }
  ]
},

  // Admin dashboard
  {
  path: '/admin',
  component: AdminLayout,
  meta: {
    requiresAuth: true,
    allowedRoles: ['admin']
  },
  children: [
    {
      path: '',
      redirect: '/admin/dashboard'
    },
    {
      path: 'dashboard',
      name: 'AdminDashboard',
      component: AdminDashboard
    },
    {
      path: 'applications',
      name: 'AdminApplications',
      component: AdminApplications
    },
    {
      path: 'hostels',
      name: 'AdminHostels',
      component: AdminHostels
    },
    {
      path: 'rooms',
      name: 'AdminRooms',
      component: AdminRooms
    },
    {
      path: 'profile',
      name: 'AdminProfile',
      component: AdminProfile
    }
  ]
},
  // Unknown page
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Navigation protection
router.beforeEach((to) => {
  const authStore = useAuthStore()

  // Protect login and registration pages
  if (to.meta.guestOnly && authStore.isAuthenticated) {
    if (authStore.role === 'student') {
      return '/student/dashboard'
    }

    if (authStore.role === 'admin') {
      return '/admin/dashboard'
    }

    authStore.logout()
    return '/'
  }

  // Protect dashboards
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return to.path.startsWith('/admin')
      ? '/admin/login'
      : '/login'
  }

  // Protect user roles
  if (
    to.meta.allowedRoles &&
    !to.meta.allowedRoles.includes(authStore.role)
  ) {
    if (authStore.role === 'student') {
      return '/student/dashboard'
    }

    if (authStore.role === 'admin') {
      return '/admin/dashboard'
    }

    return '/'
  }

  return true
})

export default router
