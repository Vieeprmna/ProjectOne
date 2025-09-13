import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/pages/Login.vue'
import LandingPage from '@/pages/LandingPage.vue'
// Import other components as needed
import Restock from '@/pages/Restock.vue'
// import Penjualan from '@/components/Penjualan.vue'

const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: {
      requiresAuth: false,
      title: 'Login',
    },
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: LandingPage,
    meta: {
      requiresAuth: true,
      title: 'Dashboard',
    },
  },
  {
    path: '/restock',
    name: 'Restock',
    component: Restock, // Direct import
    meta: {
      requiresAuth: true,
      title: 'Restock Barang',
    },
  },
  {
    path: '/penjualan',
    name: 'Penjualan',
    // component: Penjualan,
    component: () => import('@/pages/Penjualan.vue'), // Lazy loading
    meta: {
      requiresAuth: true,
      title: 'Penjualan',
    },
  },
  {
    // Catch all 404s and redirect to login
    path: '/:pathMatch(.*)*',
    redirect: '/login',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation Guard
router.beforeEach((to, from, next) => {
  // Update document title
  document.title = to.meta.title || 'Toko Management System'

  // Check if route requires authentication
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    // Check if user is authenticated
    const isAuthenticated = checkAuth()

    if (!isAuthenticated) {
      // Redirect to login page if not authenticated
      next('/login')
    } else {
      next()
    }
  } else {
    // If user is already authenticated and trying to access login page
    if (to.path === '/login' && checkAuth()) {
      next('/dashboard')
    } else {
      next()
    }
  }
})

// Helper function to check authentication
function checkAuth() {
  // Check if user token exists in localStorage
  const token = localStorage.getItem('authToken')

  if (!token) {
    return false
  }

  // Optional: Add token validation logic here
  try {
    // You can add JWT token validation here
    // const decodedToken = jwt_decode(token)
    // const currentTime = Date.now() / 1000
    // return decodedToken.exp > currentTime

    return true
  } catch (error) {
    // If token is invalid, remove it
    localStorage.removeItem('authToken')
    return false
  }
}

export default router
