<template>
  <div class="min-h-screen bg-orange-300">
    <!-- Loading Overlay -->
    <div
      v-if="isLoading"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg p-6 flex items-center space-x-4">
        <div
          class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"
        ></div>
        <span class="text-gray-700">Memuat data...</span>
      </div>
    </div>

    <!-- Sidebar -->
    <div class="flex">
      <!-- Left Sidebar -->
      <div class="w-64 bg-gray-100 min-h-screen p-4">
        <div class="space-y-4">
          <!-- Logo/Title -->
          <h2 class="text-xl font-bold text-gray-800 mb-8">Restock Barang</h2>

          <!-- Navigation Menu -->
          <nav class="space-y-2">
            <div
              class="flex items-center space-x-3 p-3 bg-orange-200 rounded-lg cursor-pointer"
            >
              <div class="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span class="text-gray-700 font-medium">Dashboard</span>
            </div>

            <div
              class="flex items-center space-x-3 p-3 hover:bg-gray-200 rounded-lg cursor-pointer"
            >
              <div class="w-2 h-2 bg-gray-400 rounded-full"></div>
              <span class="text-gray-600">Live Product</span>
            </div>

            <div
              class="flex items-center space-x-3 p-3 hover:bg-gray-200 rounded-lg cursor-pointer"
            >
              <div class="w-2 h-2 bg-gray-400 rounded-full"></div>
              <span class="text-gray-600">Manage Catalogue</span>
            </div>
          </nav>
        </div>
      </div>

      <!-- Main Content -->
      <div class="flex-1 p-6">
        <!-- Header -->
        <div class="flex justify-between items-center mb-6">
          <div>
            <h1 class="text-2xl font-bold text-white">Dashboard Restock</h1>
            <p class="text-white/80">Kelola stok barang dan inventori toko</p>
          </div>

          <!-- Actions -->
          <div class="flex space-x-3">
            <button
              @click="refreshData"
              :disabled="isLoading"
              class="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition duration-200 disabled:opacity-50"
            >
              🔄 Refresh
            </button>
            <button
              @click="goBack"
              class="bg-white text-orange-400 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition duration-200"
            >
              ← Kembali
            </button>
          </div>
        </div>

        <!-- Error Message -->
        <div
          v-if="errorMessage"
          class="mb-6 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg"
        >
          {{ errorMessage }}
          <button
            @click="clearError"
            class="ml-4 text-red-800 hover:text-red-900"
          >
            ✕
          </button>
        </div>

        <!-- Success Message -->
        <div
          v-if="successMessage"
          class="mb-6 p-4 bg-green-100 border border-green-300 text-green-700 rounded-lg"
        >
          {{ successMessage }}
          <button
            @click="clearSuccess"
            class="ml-4 text-green-800 hover:text-green-900"
          >
            ✕
          </button>
        </div>

        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <!-- Total Revenue Card -->
          <div class="bg-white rounded-lg p-6 shadow-lg">
            <div class="flex justify-between items-start mb-4">
              <div>
                <p class="text-gray-600 text-sm">Total Penjualan Hari</p>
                <h3 class="text-2xl font-bold text-gray-800">
                  {{ formatCurrency(dashboardStats.totalSales) }}
                </h3>
              </div>
              <div class="text-green-500">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </div>
            </div>
            <!-- Mini Chart -->
            <div
              class="h-12 bg-gradient-to-r from-orange-200 to-orange-300 rounded flex items-end justify-between px-1"
            >
              <div class="w-1 bg-orange-500 rounded" style="height: 60%"></div>
              <div class="w-1 bg-orange-500 rounded" style="height: 40%"></div>
              <div class="w-1 bg-orange-500 rounded" style="height: 80%"></div>
              <div class="w-1 bg-orange-500 rounded" style="height: 30%"></div>
              <div class="w-1 bg-orange-500 rounded" style="height: 90%"></div>
              <div class="w-1 bg-orange-500 rounded" style="height: 70%"></div>
            </div>
          </div>

          <!-- Stock Card -->
          <div class="bg-white rounded-lg p-6 shadow-lg">
            <div class="flex justify-between items-start mb-4">
              <div>
                <p class="text-gray-600 text-sm">Total Stok</p>
                <h3 class="text-2xl font-bold text-gray-800">
                  {{ dashboardStats.totalStock.toLocaleString() }}
                </h3>
              </div>
              <div class="text-blue-500">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="text-sm text-gray-500">
              {{ dashboardStats.totalItems }} jenis barang
            </div>
          </div>

          <!-- Low Stock Card -->
          <div class="bg-white rounded-lg p-6 shadow-lg">
            <div class="flex justify-between items-start mb-4">
              <div>
                <p class="text-gray-600 text-sm">Stok Menipis</p>
                <h3 class="text-2xl font-bold text-red-600">
                  {{ dashboardStats.lowStockCount }}
                </h3>
              </div>
              <div class="text-red-500">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="text-sm text-red-500">
              {{ dashboardStats.lowStockCount }} item perlu restock
            </div>
          </div>

          <!-- Categories Card -->
          <div class="bg-white rounded-lg p-6 shadow-lg">
            <div class="flex justify-between items-start mb-4">
              <div>
                <p class="text-gray-600 text-sm">Kategori</p>
                <h3 class="text-2xl font-bold text-gray-800">
                  {{ dashboardStats.totalCategories }}
                </h3>
              </div>
              <div class="text-purple-500">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="text-sm text-gray-500">Aktif</div>
          </div>
        </div>

        <!-- Charts and Tables Section -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <!-- Sales Chart -->
          <div class="bg-white rounded-lg p-6 shadow-lg">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-lg font-semibold text-gray-800">
                Tren Penjualan
              </h3>
              <select
                v-model="chartPeriod"
                @change="loadChartData"
                class="text-sm border border-gray-300 rounded px-2 py-1"
              >
                <option value="7">7 Hari</option>
                <option value="30">30 Hari</option>
                <option value="90">90 Hari</option>
              </select>
            </div>
            <div
              class="h-48 bg-gray-50 rounded flex items-end justify-between p-4"
            >
              <!-- Simple Bar Chart Representation -->
              <div class="flex items-end space-x-2 h-full w-full">
                <div
                  v-for="(value, index) in chartData"
                  :key="index"
                  class="bg-orange-400 w-8 rounded-t"
                  :style="`height: ${value}%`"
                ></div>
              </div>
            </div>
          </div>

          <!-- Category Breakdown -->
          <div class="bg-white rounded-lg p-6 shadow-lg">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">
              Kategori Teratas
            </h3>
            <div class="space-y-4">
              <!-- Category Items -->
              <div
                v-for="category in topCategories"
                :key="category.name"
                class="flex items-center justify-between"
              >
                <div class="flex items-center space-x-3">
                  <div
                    class="w-4 h-4 rounded"
                    :style="`background-color: ${category.color}`"
                  ></div>
                  <span class="text-gray-700">{{ category.name }}</span>
                </div>
                <div class="text-right">
                  <div class="font-semibold text-gray-800">
                    {{ category.percentage }}%
                  </div>
                  <div class="text-sm text-gray-500">
                    {{ formatCurrency(category.value) }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Inventory Table -->
        <div class="bg-white rounded-lg shadow-lg overflow-hidden">
          <div class="p-6 border-b border-gray-200">
            <div class="flex justify-between items-center">
              <h3 class="text-lg font-semibold text-gray-800">
                Inventori Terkini
              </h3>
              <div class="flex space-x-3">
                <button
                  @click="showAddModal = true"
                  class="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-orange-600 transition duration-200"
                >
                  + Tambah Barang
                </button>
                <button
                  @click="exportData"
                  class="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition duration-200"
                >
                  Export
                </button>
              </div>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50">
                <tr>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Produk
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Kategori
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Stok
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Harga
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Status
                  </th>
                  <th
                    class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-if="inventoryData.length === 0">
                  <td colspan="6" class="px-6 py-12 text-center text-gray-500">
                    <div class="text-lg mb-2">Tidak ada data</div>
                    <div class="text-sm">
                      Data inventori belum tersedia atau sedang dimuat
                    </div>
                  </td>
                </tr>
                <tr
                  v-else
                  v-for="item in inventoryData"
                  :key="item.id"
                  class="hover:bg-gray-50"
                >
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div
                        class="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center mr-3"
                      >
                        <img
                          v-if="item.image"
                          :src="item.image"
                          :alt="item.name"
                          class="w-10 h-10 object-cover rounded-lg"
                        />
                        <span v-else class="text-xs text-gray-600">IMG</span>
                      </div>
                      <div>
                        <div class="text-sm font-medium text-gray-900">
                          {{ item.name }}
                        </div>
                        <div class="text-sm text-gray-500">{{ item.sku }}</div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {{ item.category }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {{ item.stock }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {{ formatCurrency(item.price) }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span
                      :class="getStatusClass(item.status)"
                      class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                    >
                      {{ item.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      @click="editItem(item)"
                      class="text-orange-600 hover:text-orange-900 mr-3"
                    >
                      Edit
                    </button>
                    <button
                      @click="restockItem(item)"
                      class="text-blue-600 hover:text-blue-900"
                    >
                      Restock
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Restock Modal -->
    <div
      v-if="showRestockModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 class="text-lg font-semibold mb-4">Restock Barang</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Nama Produk</label
            >
            <input
              type="text"
              :value="selectedItem?.name"
              disabled
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Stok Saat Ini</label
            >
            <input
              type="text"
              :value="selectedItem?.stock"
              disabled
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Jumlah Tambahan</label
            >
            <input
              type="number"
              v-model="restockAmount"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Masukkan jumlah"
              min="1"
            />
          </div>
        </div>
        <div class="flex justify-end space-x-3 mt-6">
          <button
            @click="closeRestockModal"
            class="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            :disabled="isRestocking"
          >
            Batal
          </button>
          <button
            @click="confirmRestock"
            class="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:opacity-50"
            :disabled="isRestocking"
          >
            <span v-if="isRestocking">Loading...</span>
            <span v-else>Confirm Restock</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Add Item Modal -->
    <div
      v-if="showAddModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 class="text-lg font-semibold mb-4">Tambah Barang Baru</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Nama Produk</label
            >
            <input
              type="text"
              v-model="newItem.name"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Masukkan nama produk"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >SKU</label
            >
            <input
              type="text"
              v-model="newItem.sku"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Masukkan SKU"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Kategori</label
            >
            <input
              type="text"
              v-model="newItem.category"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Masukkan kategori"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Stok Awal</label
            >
            <input
              type="number"
              v-model="newItem.stock"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Masukkan stok awal"
              min="0"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Harga</label
            >
            <input
              type="number"
              v-model="newItem.price"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Masukkan harga"
              min="0"
            />
          </div>
        </div>
        <div class="flex justify-end space-x-3 mt-6">
          <button
            @click="closeAddModal"
            class="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            :disabled="isAdding"
          >
            Batal
          </button>
          <button
            @click="confirmAddItem"
            class="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:opacity-50"
            :disabled="isAdding"
          >
            <span v-if="isAdding">Loading...</span>
            <span v-else>Tambah Barang</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Restock',
  data() {
    return {
      isLoading: false,
      isRestocking: false,
      isAdding: false,
      errorMessage: '',
      successMessage: '',
      showRestockModal: false,
      showAddModal: false,
      selectedItem: null,
      restockAmount: '',
      chartPeriod: '7',
      inventoryData: [],
      dashboardStats: {
        totalSales: 0,
        totalStock: 0,
        totalItems: 0,
        lowStockCount: 0,
        totalCategories: 0,
      },
      chartData: [60, 80, 45, 90, 70, 85, 95],
      topCategories: [],
      newItem: {
        name: '',
        sku: '',
        category: '',
        stock: 0,
        price: 0,
      },
    }
  },
  async mounted() {
    await this.loadAllData()
  },
  methods: {
    async loadAllData() {
      this.isLoading = true
      this.clearMessages()

      try {
        await Promise.all([
          this.loadInventoryData(),
          this.loadDashboardStats(),
          this.loadTopCategories(),
          this.loadChartData(),
        ])
      } catch (error) {
        console.error('Error loading data:', error)
        this.errorMessage = 'Gagal memuat data. Silakan coba lagi.'
      } finally {
        this.isLoading = false
      }
    },

    async loadInventoryData() {
      try {
        // Replace with your actual API endpoint
        const response = await fetch('/api/inventory', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('authToken')}`,
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()

        // Process the data and add status
        this.inventoryData = data.map((item) => ({
          ...item,
          status: this.calculateStatus(item.stock),
        }))
      } catch (error) {
        console.error('Error loading inventory:', error)

        // Fallback to sample data for development
        this.inventoryData = [
          {
            id: 1,
            name: 'Indomie Goreng',
            sku: 'SKU-001',
            category: 'Makanan',
            stock: 150,
            price: 2500,
            status: 'Normal',
          },
          {
            id: 2,
            name: 'Aqua 600ml',
            sku: 'SKU-002',
            category: 'Minuman',
            stock: 25,
            price: 3000,
            status: 'Stok Menipis',
          },
          {
            id: 3,
            name: 'Sabun Mandi Lifebuoy',
            sku: 'SKU-003',
            category: 'Perawatan',
            stock: 80,
            price: 4500,
            status: 'Normal',
          },
          {
            id: 4,
            name: 'Beras Premium 5kg',
            sku: 'SKU-004',
            category: 'Makanan',
            stock: 5,
            price: 65000,
            status: 'Habis',
          },
          {
            id: 5,
            name: 'Teh Botol Sosro',
            sku: 'SKU-005',
            category: 'Minuman',
            stock: 120,
            price: 4000,
            status: 'Normal',
          },
        ]
      }
    },

    async loadDashboardStats() {
      try {
        const response = await fetch('/api/dashboard/stats', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('authToken')}`,
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        this.dashboardStats = await response.json()
      } catch (error) {
        console.error('Error loading dashboard stats:', error)

        // Fallback data
        this.dashboardStats = {
          totalSales: 4200000,
          totalStock: 2400000,
          totalItems: this.inventoryData.length,
          lowStockCount: this.inventoryData.filter((item) => item.stock < 50)
            .length,
          totalCategories: [
            ...new Set(this.inventoryData.map((item) => item.category)),
          ].length,
        }
      }
    },

    async loadTopCategories() {
      try {
        const response = await fetch('/api/dashboard/categories', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('authToken')}`,
            'Content-Type': 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        this.topCategories = await response.json()
      } catch (error) {
        console.error('Error loading categories:', error)

        // Fallback data
        this.topCategories = [
          {
            name: 'Makanan & Minuman',
            percentage: 45.2,
            value: 1900000,
            color: '#10B981',
          },
          {
            name: 'Peralatan Rumah',
            percentage: 28.7,
            value: 1200000,
            color: '#F59E0B',
          },
          {
            name: 'Elektronik',
            percentage: 18.3,
            value: 770000,
            color: '#3B82F6',
          },
          { name: 'Pakaian', percentage: 7.8, value: 330000, color: '#8B5CF6' },
        ]
      }
    },

    async loadChartData() {
      try {
        const response = await fetch(
          `/api/dashboard/chart?period=${this.chartPeriod}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('authToken')}`,
              'Content-Type': 'application/json',
            },
          }
        )

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        this.chartData = data.map(
          (item) => item.percentage || Math.random() * 100
        )
      } catch (error) {
        console.error('Error loading chart data:', error)

        // Fallback random data
        this.chartData = Array.from(
          { length: 7 },
          () => Math.floor(Math.random() * 100) + 20
        )
      }
    },

    async refreshData() {
      await this.loadAllData()
      this.successMessage = 'Data berhasil diperbarui'
      setTimeout(() => this.clearSuccess(), 3000)
    },

    calculateStatus(stock) {
      if (stock === 0) return 'Habis'
      if (stock < 50) return 'Stok Menipis'
      return 'Normal'
    },

    goBack() {
      this.$router.push('/dashboard')
    },

    formatCurrency(amount) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
      }).format(amount)
    },

    getStatusClass(status) {
      switch (status) {
        case 'Normal':
          return 'bg-green-100 text-green-800'
        case 'Stok Menipis':
          return 'bg-yellow-100 text-yellow-800'
        case 'Habis':
          return 'bg-red-100 text-red-800'
        default:
          return 'bg-gray-100 text-gray-800'
      }
    },

    editItem(item) {
      // Implement edit functionality
      alert(`Edit ${item.name} - Fitur akan diimplementasikan`)
    },

    restockItem(item) {
      this.selectedItem = { ...item }
      this.restockAmount = ''
      this.showRestockModal = true
    },

    closeRestockModal() {
      this.showRestockModal = false
      this.selectedItem = null
      this.restockAmount = ''
    },

    async confirmRestock() {
      if (!this.restockAmount || this.restockAmount <= 0) {
        this.errorMessage = 'Masukkan jumlah yang valid'
        setTimeout(() => this.clearError(), 3000)
        return
      }

      this.isRestocking = true
      this.clearMessages()

      try {
        // API call to update stock
        const response = await fetch(
          `/api/inventory/${this.selectedItem.id}/restock`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${localStorage.getItem('authToken')}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              amount: parseInt(this.restockAmount),
              note: `Restock ${this.restockAmount} unit`,
            }),
          }
        )

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const updatedItem = await response.json()

        // Update local data
        const itemIndex = this.inventoryData.findIndex(
          (item) => item.id === this.selectedItem.id
        )
        if (itemIndex !== -1) {
          this.inventoryData[itemIndex] = {
            ...this.inventoryData[itemIndex],
            stock: updatedItem.stock,
            status: this.calculateStatus(updatedItem.stock),
          }
        }

        this.successMessage = `Berhasil menambah ${this.restockAmount} unit ke ${this.selectedItem.name}`
        this.closeRestockModal()

        // Refresh stats
        await this.loadDashboardStats()

        setTimeout(() => this.clearSuccess(), 3000)
      } catch (error) {
        console.error('Restock error:', error)
        this.errorMessage = 'Gagal melakukan restock. Silakan coba lagi.'
        setTimeout(() => this.clearError(), 3000)
      } finally {
        this.isRestocking = false
      }
    },

    closeAddModal() {
      this.showAddModal = false
      this.newItem = {
        name: '',
        sku: '',
        category: '',
        stock: 0,
        price: 0,
      }
    },

    async confirmAddItem() {
      // Validate form
      if (!this.newItem.name || !this.newItem.sku || !this.newItem.category) {
        this.errorMessage = 'Semua field harus diisi'
        setTimeout(() => this.clearError(), 3000)
        return
      }

      this.isAdding = true
      this.clearMessages()

      try {
        const response = await fetch('/api/inventory', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('authToken')}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: this.newItem.name,
            sku: this.newItem.sku,
            category: this.newItem.category,
            stock: parseInt(this.newItem.stock),
            price: parseFloat(this.newItem.price),
          }),
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const newItem = await response.json()

        // Add to local data
        this.inventoryData.push({
          ...newItem,
          status: this.calculateStatus(newItem.stock),
        })

        this.successMessage = `Berhasil menambah barang ${this.newItem.name}`
        this.closeAddModal()

        // Refresh stats
        await this.loadDashboardStats()

        setTimeout(() => this.clearSuccess(), 3000)
      } catch (error) {
        console.error('Add item error:', error)
        this.errorMessage = 'Gagal menambah barang. Silakan coba lagi.'
        setTimeout(() => this.clearError(), 3000)
      } finally {
        this.isAdding = false
      }
    },

    exportData() {
      try {
        // Create CSV content
        const csvContent = [
          ['Nama Produk', 'SKU', 'Kategori', 'Stok', 'Harga', 'Status'].join(
            ','
          ),
          ...this.inventoryData.map((item) =>
            [
              `"${item.name}"`,
              item.sku,
              item.category,
              item.stock,
              item.price,
              item.status,
            ].join(',')
          ),
        ].join('\n')

        // Create and download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const link = document.createElement('a')
        const url = URL.createObjectURL(blob)
        link.setAttribute('href', url)
        link.setAttribute(
          'download',
          `inventory_${new Date().toISOString().split('T')[0]}.csv`
        )
        link.style.visibility = 'hidden'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        this.successMessage = 'Data berhasil diekspor'
        setTimeout(() => this.clearSuccess(), 3000)
      } catch (error) {
        console.error('Export error:', error)
        this.errorMessage = 'Gagal mengekspor data'
        setTimeout(() => this.clearError(), 3000)
      }
    },

    clearError() {
      this.errorMessage = ''
    },

    clearSuccess() {
      this.successMessage = ''
    },

    clearMessages() {
      this.errorMessage = ''
      this.successMessage = ''
    },
  },
}
</script>

<style scoped>
/* Additional custom styles */
.transition {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
