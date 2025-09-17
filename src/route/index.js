import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../pages/Login.vue'
import LandingPage from '../pages/LandingPage.vue'
import MainLayout from '../layouts/MainLayout.vue'
import RestockDashboard from '../layouts/RestockDashboard.vue'
import RestockProducts from '../layouts/RestockProducts.vue'
import FinancialReport from '../layouts/FinancialReport.vue'
import SalesDashboard from '../layouts/SalesDashboard.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: LoginPage },
  { path: '/landing', name: 'Landing', component: LandingPage },
  {
    path: '/app',
    component: MainLayout,
    children: [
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
      {
        path: 'sales/dashboard',
        name: 'SalesDashboard',
        component: SalesDashboard,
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
