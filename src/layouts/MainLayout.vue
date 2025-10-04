<!-- src/layouts/MainLayout.vue -->
<template>
  <div class="flex min-h-screen">
    <!-- Sidebar dinamis -->
    <component :is="currentSidebar" @logout="handleLogout" />

    <!-- Main Content -->
    <div class="flex-1">
      <router-view />
    </div>
  </div>
</template>

<script>
import RestockSidebar from '../sidebar/RestockSidebar.vue'
import SalesSidebar from '../sidebar/SalesSidebar.vue'

export default {
  components: { RestockSidebar, SalesSidebar },
  computed: {
    currentSidebar() {
      const path = this.$route.path
      if (path.startsWith('/app/restock')) {
        return 'RestockSidebar'
      } else if (path.startsWith('/app/sales')) {
        return 'SalesSidebar'
      }
      return 'RestockSidebar' // default kalau route ga cocok
    },
  },
  methods: {
    handleLogout() {
      localStorage.removeItem('authToken')
      localStorage.removeItem('username')
      this.$router.push('/login')
    },
  },
}
</script>
