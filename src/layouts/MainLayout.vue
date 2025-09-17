<!-- src/layouts/MainLayout.vue -->
<template>
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <RestockSidebar @logout="handleLogout" />

    <!-- Main Content -->
    <div class="flex-1">
      <router-view />
    </div>
  </div>
</template>

<script>
import RestockSidebar from '../sidebar/RestockSidebar.vue'

export default {
  components: { RestockSidebar },
  methods: {
    handleLogout() {
      localStorage.removeItem('authToken')
      localStorage.removeItem('username')
      this.$router.push('/login')
    },
  },
}
</script>
