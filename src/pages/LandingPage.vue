<template>
  <div class="min-h-screen bg-orange-300 p-8">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="flex justify-between items-center mb-12">
        <h1 class="text-3xl font-bold text-white">Dashboard</h1>
        <button
          @click="handleLogout"
          class="bg-white text-orange-400 px-6 py-2 rounded-md font-medium hover:bg-gray-50 transition duration-200"
        >
          Logout
        </button>
      </div>

      <!-- Menu Cards -->
      <div class="flex flex-wrap gap-8 justify-center">
        <!-- Restock Barang Card -->
        <div
          @click="navigateToRestock"
          class="bg-white rounded-lg shadow-lg p-8 w-64 cursor-pointer transform hover:scale-105 transition duration-300 hover:shadow-xl"
        >
          <!-- Icon -->
          <div class="flex justify-center mb-6">
            <div
              class="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center"
            >
              <!-- Restock Icon -->
              <svg
                class="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"
                ></path>
              </svg>
            </div>
          </div>

          <!-- Title -->
          <h2 class="text-center text-xl font-semibold text-gray-800">
            Restock<br />Barang
          </h2>
        </div>

        <!-- Penjualan Card -->
        <div
          @click="navigateToPenjualan"
          class="bg-white rounded-lg shadow-lg p-8 w-64 cursor-pointer transform hover:scale-105 transition duration-300 hover:shadow-xl"
        >
          <!-- Icon -->
          <div class="flex justify-center mb-6">
            <div
              class="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center"
            >
              <!-- Money Bag Icon -->
              <svg
                class="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </div>
          </div>

          <!-- Title -->
          <h2 class="text-center text-xl font-semibold text-gray-800">
            Penjualan
          </h2>
        </div>
      </div>

      <!-- Welcome Message -->
      <div class="mt-12 text-center">
        <p class="text-white text-lg">
          Selamat datang di sistem manajemen toko
        </p>
        <p class="text-white/80 mt-2">
          Pilih menu di atas untuk mulai menggunakan aplikasi
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LandingPage',
  mounted() {
    // Check if user is authenticated
    // You can add authentication check here
    console.log('Landing page loaded')
  },
  methods: {
    navigateToRestock() {
      // Navigate to restock page
      this.$router.push('/restock')
    },

    navigateToPenjualan() {
      // Navigate to penjualan page
      this.$router.push('/penjualan')
    },

    handleLogout() {
      // Add logout logic here
      // Example: Clear user session, remove tokens, etc.

      // Confirm logout
      if (confirm('Apakah Anda yakin ingin logout?')) {
        // Clear authentication data
        localStorage.removeItem('authToken')
        // this.$store.dispatch('auth/logout');

        // Redirect to login page
        this.$router.push('/login')
      }
    },
  },
}
</script>

<style scoped>
/* Additional hover effects */
.transform {
  transform: translateZ(0);
}

.hover\:scale-105:hover {
  transform: scale(1.05);
}
</style>
