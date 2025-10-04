<!-- src/sidebar/SalesSidebar.vue -->
<template>
  <div class="bg-white shadow-lg w-64 min-h-screen flex flex-col border-r">
    <!-- Header -->
    <div class="p-4 border-b border-gray-200">
      <h2 class="text-xl font-bold text-gray-700">Sales Panel</h2>
    </div>

    <!-- Menu -->
    <nav class="flex-1 p-4 space-y-4 text-gray-700">
      <router-link
        to="/app/sales/dashboard"
        class="flex items-center space-x-3 hover:text-black"
        active-class="font-bold text-black"
      >
        <i class="fas fa-home"></i>
        <span>Dashboard</span>
      </router-link>

      <router-link
        to="/app/sales/transaksi"
        class="flex items-center space-x-3 hover:text-black"
        active-class="font-bold text-black"
      >
        <i class="fas fa-list"></i>
        <span>Transaksi</span>
      </router-link>
    </nav>

    <!-- Footer -->
    <div class="p-4 border-t border-gray-200">
      <button
        @click="$emit('logout')"
        class="flex items-center space-x-3 text-red-500 font-bold hover:text-red-600"
      >
        <i class="fas fa-arrow-left"></i>
        <span>Kembali</span>
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SalesSidebar',
}
</script>

<style scoped>
/* biar konsisten icon sama text */
i {
  width: 20px;
  text-align: center;
}
</style>
