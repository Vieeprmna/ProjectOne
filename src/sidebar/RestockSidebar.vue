<!-- RestockSidebar.vue -->
<template>
  <div class="bg-white shadow-lg w-64 min-h-screen flex flex-col border-r">
    <!-- Header/Logo -->
    <div class="p-4 border-b border-gray-200">
      <div class="flex items-center">
        <div
          class="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center"
        >
          <HomeIcon class="w-5 h-5 text-white" />
        </div>
        <h2 class="ml-3 text-lg font-semibold text-gray-800">Restock System</h2>
      </div>
    </div>

    <!-- Navigation Menu -->
    <nav class="flex-1 p-4">
      <ul class="space-y-2">
        <li>
          <router-link
            to="/app/restock/dashboard"
            class="flex items-center px-4 py-3 rounded-lg transition-colors"
            :class="
              isActiveRoute('/app/restock/dashboard')
                ? 'bg-orange-100 text-orange-700 border-r-4 border-orange-500'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
            "
          >
            <HomeIcon class="w-5 h-5 mr-3" />
            Dashboard
          </router-link>
        </li>

        <li>
          <router-link
            to="/app/restock/products"
            class="flex items-center px-4 py-3 rounded-lg transition-colors"
            :class="
              isActiveRoute('/app/restock/products')
                ? 'bg-orange-100 text-orange-700 border-r-4 border-orange-500'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
            "
          >
            <ClipboardDocumentListIcon class="w-5 h-5 mr-3" />
            List Product
          </router-link>
        </li>

        <li>
          <router-link
            to="/app/restock/financial-report"
            class="flex items-center px-4 py-3 rounded-lg transition-colors"
            :class="
              isActiveRoute('/app/restock/financial-report')
                ? 'bg-orange-100 text-orange-700 border-r-4 border-orange-500'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
            "
          >
            <ChartBarIcon class="w-5 h-5 mr-3" />
            Laporan Keuangan
          </router-link>
        </li>
      </ul>
    </nav>

    <!-- Footer/User Info -->
    <div class="p-4 border-t border-gray-200">
      <div class="flex items-center">
        <div
          class="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center"
        >
          <UserIcon class="w-5 h-5 text-white" />
        </div>
        <div class="ml-3">
          <p class="text-sm font-medium text-gray-700">Admin Restock</p>
          <button
            @click="logout"
            class="text-xs text-red-500 hover:text-red-700"
          >
            Kembali
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useRoute, useRouter } from 'vue-router'
import {
  HomeIcon,
  UserIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
} from '@heroicons/vue/24/outline'

export default {
  name: 'RestockSidebar',
  components: {
    HomeIcon,
    UserIcon,
    ChartBarIcon,
    ClipboardDocumentListIcon,
  },
  setup() {
    const route = useRoute()
    const router = useRouter()

    const isActiveRoute = (path) => {
      return route.path === path
    }

    const logout = () => {
      localStorage.removeItem('authToken') // hapus token login
      router.push('/landing') // redirect ke LandingPage
    }

    return {
      isActiveRoute,
      logout,
    }
  },
}
</script>
