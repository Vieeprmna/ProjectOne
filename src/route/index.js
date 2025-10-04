// src/route/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Pages
import LoginPage from '../pages/Login.vue'
import LandingPage from '../pages/LandingPage.vue'

// Layout
import MainLayout from '../layouts/MainLayout.vue'

// Restock
import RestockDashboard from '../components/RestockDashboard.vue'
import RestockProducts from '../components/RestockProducts.vue'
import FinancialReport from '../components/FinancialReport.vue'

// Sales
import SalesDashboard from '../components/SalesDashboard.vue'
import SalesTransaksi from '../components/SalesTransaksi.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: LoginPage },
  { path: '/landing', name: 'Landing', component: LandingPage },
  {
    path: '/app',
    component: MainLayout,
    children: [
      // RESTOCK ROUTES
      {
        path: 'restock/dashboard',
        name: 'RestockDashboard',
        component: RestockDashboard,
      },
      {
        path: 'restock/products',
        name: 'Products',
        component: RestockProducts,
      },
      {
        path: 'restock/financial-report',
        name: 'FinancialReport',
        component: FinancialReport,
      },

      // SALES ROUTES
      {
        path: 'sales/dashboard',
        name: 'SalesDashboard',
        component: SalesDashboard,
      },
      {
        path: 'sales/transaksi',
        name: 'SalesTransaksi',
        component: SalesTransaksi,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Auth guard
router.beforeEach((to, from, next) => {
  const isLoggedIn = !!localStorage.getItem('authToken')

  if (to.name !== 'Login' && !isLoggedIn) {
    next({ name: 'Login' })
  } else if (to.name === 'Login' && isLoggedIn) {
    next({ name: 'Landing' })
  } else {
    next()
  }
})

export default router
