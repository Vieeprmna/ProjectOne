<!-- RestockDashboard.vue -->
<template>
  <div class="bg-orange-300 min-h-screen p-6">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Restock Barang</h1>
    </div>

    <!-- Stats Cards Row -->
    <div class="grid grid-cols-4 gap-4 mb-6">
      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-sm text-gray-600 mb-1">Total Penjualan</h3>
        <p class="text-xl font-bold text-gray-800">Rp.4.200.000</p>
      </div>
      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-sm text-gray-600 mb-1">Total Stock</h3>
        <p class="text-xl font-bold text-gray-800">Rp.2.400.000</p>
      </div>
      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-sm text-gray-600 mb-1">Laba Bersih</h3>
        <p class="text-xl font-bold text-gray-800">Rp.1.500.000</p>
      </div>
      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-sm text-gray-600 mb-1">Total Transaksi</h3>
        <p class="text-xl font-bold text-gray-800">12</p>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-2 gap-6 mb-6">
      <!-- Tren Penjualan Chart -->
      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-lg font-semibold mb-4">Tren Penjualan Harian</h3>
        <div class="h-48 flex items-end justify-center space-x-2">
          <!-- Simple line chart representation -->
          <div class="relative w-full h-full">
            <svg class="w-full h-full" viewBox="0 0 300 150">
              <polyline
                points="20,120 40,110 60,100 80,95 100,105 120,90 140,85 160,80 180,75 200,70 220,65 240,60 260,55 280,50"
                stroke="#fb923c"
                stroke-width="2"
                fill="none"
              />
              <circle cx="280" cy="50" r="3" fill="#fb923c" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Pendapatan & Pengeluaran Chart -->
      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-lg font-semibold mb-4">Pendapatan & Pengeluaran</h3>
        <div class="h-48 flex items-end justify-center space-x-8">
          <div class="flex flex-col items-center">
            <div class="w-16 h-32 bg-green-500 rounded-t"></div>
            <span class="mt-2 text-sm text-gray-600">Pendapatan</span>
          </div>
          <div class="flex flex-col items-center">
            <div class="w-16 h-24 bg-orange-500 rounded-t"></div>
            <span class="mt-2 text-sm text-gray-600">Pengeluaran</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Transactions Table -->
    <div class="bg-white rounded-lg shadow">
      <div class="p-4 border-b border-gray-200">
        <h3 class="text-lg font-semibold">Daftar Transaksi</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-orange-400">
            <tr>
              <th class="px-4 py-3 text-left text-white font-medium">
                Tanggal
              </th>
              <th class="px-4 py-3 text-left text-white font-medium">
                Kode Transaksi
              </th>
              <th class="px-4 py-3 text-left text-white font-medium">Jenis</th>
              <th class="px-4 py-3 text-left text-white font-medium">
                Nominal
              </th>
              <th class="px-4 py-3 text-left text-white font-medium">
                Keterangan
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="transaction in transactions"
              :key="transaction.id"
              class="border-b border-gray-200"
            >
              <td class="px-4 py-3 text-gray-700">{{ transaction.date }}</td>
              <td class="px-4 py-3 text-gray-700">{{ transaction.code }}</td>
              <td class="px-4 py-3 text-gray-700">{{ transaction.type }}</td>
              <td class="px-4 py-3 text-gray-700">
                {{ formatCurrency(transaction.amount) }}
              </td>
              <td class="px-4 py-3 text-gray-700">
                {{ transaction.description }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'RestockDashboard',
  setup() {
    const transactions = ref([
      {
        id: 1,
        date: '2023-03-01',
        code: 'TRX001',
        type: 'Penjualan',
        amount: 200000,
        description: 'Barang A',
      },
      {
        id: 2,
        date: '2023-03-01',
        code: 'TRX002',
        type: 'Restock',
        amount: 150000,
        description: 'Barang B',
      },
    ])

    const formatCurrency = (amount) => {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
      }).format(amount)
    }

    return {
      transactions,
      formatCurrency,
    }
  },
}
</script>
