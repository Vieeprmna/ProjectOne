<!-- FinancialReport.vue -->
<template>
  <div class="bg-orange-300 min-h-screen p-6">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Laporan Keuangan</h1>
    </div>

    <!-- Filter Section -->
    <div class="bg-white rounded-lg p-4 shadow mb-6">
      <div class="flex flex-wrap gap-4 items-center">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Periode</label
          >
          <select
            v-model="selectedPeriod"
            @change="filterData"
            class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="today">Hari Ini</option>
            <option value="week">Minggu Ini</option>
            <option value="month">Bulan Ini</option>
            <option value="year">Tahun Ini</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Dari Tanggal</label
          >
          <input
            v-model="dateFrom"
            type="date"
            @change="filterData"
            class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Sampai Tanggal</label
          >
          <input
            v-model="dateTo"
            type="date"
            @change="filterData"
            class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div class="flex items-end">
          <button
            @click="exportReport"
            class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <DocumentArrowDownIcon class="w-5 h-5" />
            <span>Export</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-sm text-gray-600 mb-1">Total Pendapatan</h3>
        <p class="text-xl font-bold text-green-600">
          {{ formatCurrency(summary.totalIncome) }}
        </p>
        <span class="text-xs text-gray-500"
          >{{ summary.incomeTransactions }} transaksi</span
        >
      </div>

      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-sm text-gray-600 mb-1">Total Pengeluaran</h3>
        <p class="text-xl font-bold text-red-600">
          {{ formatCurrency(summary.totalExpense) }}
        </p>
        <span class="text-xs text-gray-500"
          >{{ summary.expenseTransactions }} transaksi</span
        >
      </div>

      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-sm text-gray-600 mb-1">Laba Bersih</h3>
        <p
          class="text-xl font-bold"
          :class="summary.netProfit >= 0 ? 'text-green-600' : 'text-red-600'"
        >
          {{ formatCurrency(summary.netProfit) }}
        </p>
        <span
          class="text-xs"
          :class="summary.netProfit >= 0 ? 'text-green-500' : 'text-red-500'"
        >
          {{ summary.netProfit >= 0 ? 'Profit' : 'Loss' }}
        </span>
      </div>

      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-sm text-gray-600 mb-1">Total Transaksi</h3>
        <p class="text-xl font-bold text-blue-600">
          {{ summary.totalTransactions }}
        </p>
        <span class="text-xs text-gray-500">{{ selectedPeriod }}</span>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- Income vs Expense Chart -->
      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-lg font-semibold mb-4">Pendapatan vs Pengeluaran</h3>
        <div class="h-48 flex items-end justify-center space-x-8">
          <div class="flex flex-col items-center">
            <div
              class="w-16 bg-green-500 rounded-t"
              :style="{ height: getBarHeight(summary.totalIncome) + 'px' }"
            ></div>
            <span class="mt-2 text-sm text-gray-600">Pendapatan</span>
          </div>
          <div class="flex flex-col items-center">
            <div
              class="w-16 bg-red-500 rounded-t"
              :style="{ height: getBarHeight(summary.totalExpense) + 'px' }"
            ></div>
            <span class="mt-2 text-sm text-gray-600">Pengeluaran</span>
          </div>
        </div>
      </div>

      <!-- Transaction Trend -->
      <div class="bg-white rounded-lg p-4 shadow">
        <h3 class="text-lg font-semibold mb-4">Tren Transaksi Harian</h3>
        <div class="h-48 flex items-end justify-center">
          <div class="relative w-full h-full">
            <svg class="w-full h-full" viewBox="0 0 300 150">
              <polyline
                :points="trendData"
                stroke="#fb923c"
                stroke-width="2"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Transaction Details Table -->
    <div class="bg-white rounded-lg shadow">
      <div
        class="p-4 border-b border-gray-200 flex justify-between items-center"
      >
        <h3 class="text-lg font-semibold">Detail Transaksi</h3>
        <div class="flex space-x-2">
          <button
            @click="activeTab = 'all'"
            :class="
              activeTab === 'all'
                ? 'bg-orange-500 text-white'
                : 'bg-gray-200 text-gray-700'
            "
            class="px-3 py-1 rounded text-sm"
          >
            Semua
          </button>
          <button
            @click="activeTab = 'income'"
            :class="
              activeTab === 'income'
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700'
            "
            class="px-3 py-1 rounded text-sm"
          >
            Pemasukan
          </button>
          <button
            @click="activeTab = 'expense'"
            :class="
              activeTab === 'expense'
                ? 'bg-red-500 text-white'
                : 'bg-gray-200 text-gray-700'
            "
            class="px-3 py-1 rounded text-sm"
          >
            Pengeluaran
          </button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-orange-400">
            <tr>
              <th class="px-4 py-3 text-left text-white font-medium">
                Tanggal
              </th>
              <th class="px-4 py-3 text-left text-white font-medium">Kode</th>
              <th class="px-4 py-3 text-left text-white font-medium">Jenis</th>
              <th class="px-4 py-3 text-left text-white font-medium">
                Kategori
              </th>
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
              v-for="transaction in filteredTransactions"
              :key="transaction.id"
              class="border-b border-gray-200 hover:bg-gray-50"
            >
              <td class="px-4 py-3 text-gray-700">
                {{ formatDate(transaction.date) }}
              </td>
              <td class="px-4 py-3 text-gray-700">{{ transaction.code }}</td>
              <td class="px-4 py-3">
                <span
                  :class="
                    transaction.type === 'income'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  "
                  class="px-2 py-1 rounded-full text-xs font-medium"
                >
                  {{
                    transaction.type === 'income' ? 'Pemasukan' : 'Pengeluaran'
                  }}
                </span>
              </td>
              <td class="px-4 py-3 text-gray-700">
                {{ transaction.category }}
              </td>
              <td
                class="px-4 py-3 font-medium"
                :class="
                  transaction.type === 'income'
                    ? 'text-green-600'
                    : 'text-red-600'
                "
              >
                {{ transaction.type === 'income' ? '+' : '-'
                }}{{ formatCurrency(transaction.amount) }}
              </td>
              <td class="px-4 py-3 text-gray-700">
                {{ transaction.description }}
              </td>
            </tr>
            <tr v-if="filteredTransactions.length === 0">
              <td colspan="6" class="px-4 py-8 text-center text-gray-500">
                Tidak ada data transaksi untuk periode yang dipilih
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted } from 'vue'
import { DocumentArrowDownIcon } from '@heroicons/vue/24/outline'

export default {
  name: 'FinancialReport',
  components: {
    DocumentArrowDownIcon,
  },
  setup() {
    const selectedPeriod = ref('month')
    const dateFrom = ref('')
    const dateTo = ref('')
    const activeTab = ref('all')

    // Sample transaction data
    const allTransactions = ref([
      {
        id: 1,
        date: '2023-12-01',
        code: 'TRX001',
        type: 'income',
        category: 'Penjualan',
        amount: 250000,
        description: 'Penjualan Produk A',
      },
      {
        id: 2,
        date: '2023-12-01',
        code: 'TRX002',
        type: 'expense',
        category: 'Restock',
        amount: 150000,
        description: 'Pembelian Bahan Baku',
      },
      {
        id: 3,
        date: '2023-12-02',
        code: 'TRX003',
        type: 'income',
        category: 'Penjualan',
        amount: 300000,
        description: 'Penjualan Produk B',
      },
      {
        id: 4,
        date: '2023-12-02',
        code: 'TRX004',
        type: 'expense',
        category: 'Operasional',
        amount: 75000,
        description: 'Biaya Transport',
      },
      {
        id: 5,
        date: '2023-12-03',
        code: 'TRX005',
        type: 'income',
        category: 'Penjualan',
        amount: 180000,
        description: 'Penjualan Produk C',
      },
    ])

    const filteredTransactions = computed(() => {
      let transactions = allTransactions.value

      // Filter by tab
      if (activeTab.value === 'income') {
        transactions = transactions.filter((t) => t.type === 'income')
      } else if (activeTab.value === 'expense') {
        transactions = transactions.filter((t) => t.type === 'expense')
      }

      // Filter by date if specified
      if (dateFrom.value && dateTo.value) {
        transactions = transactions.filter((t) => {
          return t.date >= dateFrom.value && t.date <= dateTo.value
        })
      }

      return transactions.sort((a, b) => new Date(b.date) - new Date(a.date))
    })

    const summary = computed(() => {
      const transactions = filteredTransactions.value
      const income = transactions.filter((t) => t.type === 'income')
      const expense = transactions.filter((t) => t.type === 'expense')

      const totalIncome = income.reduce((sum, t) => sum + t.amount, 0)
      const totalExpense = expense.reduce((sum, t) => sum + t.amount, 0)

      return {
        totalIncome,
        totalExpense,
        netProfit: totalIncome - totalExpense,
        totalTransactions: transactions.length,
        incomeTransactions: income.length,
        expenseTransactions: expense.length,
      }
    })

    const trendData = computed(() => {
      // Generate simple trend line points for SVG
      const points = []
      for (let i = 0; i < 10; i++) {
        const x = 30 + i * 25
        const y = 120 - Math.random() * 60
        points.push(`${x},${y}`)
      }
      return points.join(' ')
    })

    const formatCurrency = (amount) => {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
      }).format(amount)
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      })
    }

    const getBarHeight = (value) => {
      const maxValue = Math.max(
        summary.value.totalIncome,
        summary.value.totalExpense
      )
      return maxValue > 0 ? (value / maxValue) * 150 : 0
    }

    const filterData = () => {
      // Logic for filtering based on selected period
      const today = new Date()

      switch (selectedPeriod.value) {
        case 'today':
          dateFrom.value = today.toISOString().split('T')[0]
          dateTo.value = today.toISOString().split('T')[0]
          break
        case 'week':
          const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
          dateFrom.value = weekAgo.toISOString().split('T')[0]
          dateTo.value = today.toISOString().split('T')[0]
          break
        case 'month':
          const monthAgo = new Date(
            today.getFullYear(),
            today.getMonth() - 1,
            today.getDate()
          )
          dateFrom.value = monthAgo.toISOString().split('T')[0]
          dateTo.value = today.toISOString().split('T')[0]
          break
        case 'year':
          const yearAgo = new Date(
            today.getFullYear() - 1,
            today.getMonth(),
            today.getDate()
          )
          dateFrom.value = yearAgo.toISOString().split('T')[0]
          dateTo.value = today.toISOString().split('T')[0]
          break
      }
    }

    const exportReport = () => {
      // Simple CSV export logic
      const csvContent = [
        ['Tanggal', 'Kode', 'Jenis', 'Kategori', 'Nominal', 'Keterangan'],
        ...filteredTransactions.value.map((t) => [
          t.date,
          t.code,
          t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
          t.category,
          t.amount,
          t.description,
        ]),
      ]
        .map((row) => row.join(','))
        .join('\n')

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      const url = URL.createObjectURL(blob)
      link.setAttribute('href', url)
      link.setAttribute(
        'download',
        `laporan-keuangan-${new Date().toISOString().split('T')[0]}.csv`
      )
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }

    onMounted(() => {
      filterData()
    })

    return {
      selectedPeriod,
      dateFrom,
      dateTo,
      activeTab,
      filteredTransactions,
      summary,
      trendData,
      formatCurrency,
      formatDate,
      getBarHeight,
      filterData,
      exportReport,
    }
  },
}
</script>
