<template>
  <div class="sales-laporan">
    <!-- Filter Button -->
    <div class="flex justify-end mb-6">
      <div class="relative">
        <button
          @click="showFilter = !showFilter"
          class="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-md flex items-center gap-2 transition duration-200 shadow-sm"
        >
          Filter
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </button>
        <!-- Filter Dropdown -->
        <div
          v-if="showFilter"
          class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border"
        >
          <div class="py-1">
            <a
              href="#"
              @click="selectPeriod('today')"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >Hari ini</a
            >
            <a
              href="#"
              @click="selectPeriod('week')"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >Minggu ini</a
            >
            <a
              href="#"
              @click="selectPeriod('month')"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >Bulan ini</a
            >
            <a
              href="#"
              @click="selectPeriod('year')"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >Tahun ini</a
            >
          </div>
        </div>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 class="text-sm font-medium text-gray-600 mb-2">Total Harian</h3>
          <p class="text-3xl font-bold text-gray-900">Rp 500.000</p>
        </div>
        <div>
          <h3 class="text-sm font-medium text-gray-600 mb-2">Total Bulanan</h3>
          <p class="text-3xl font-bold text-gray-900">Rp 12.500.000</p>
        </div>
      </div>

      <!-- Chart Section -->
      <div class="mt-8">
        <div class="h-64 relative">
          <!-- Chart Container -->
          <svg class="w-full h-full" viewBox="0 0 900 240">
            <!-- Y-axis labels -->
            <text x="15" y="20" class="text-xs fill-gray-500">40</text>
            <text x="15" y="55" class="text-xs fill-gray-500">30</text>
            <text x="15" y="90" class="text-xs fill-gray-500">20</text>
            <text x="15" y="125" class="text-xs fill-gray-500">10</text>
            <text x="20" y="160" class="text-xs fill-gray-500">0</text>

            <!-- Chart line with smooth curve -->
            <path
              :d="chartPath"
              fill="none"
              stroke="#3b82f6"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <!-- Data points -->
            <circle
              v-for="(point, index) in dataPoints"
              :key="index"
              :cx="point.x"
              :cy="point.y"
              r="4"
              fill="#3b82f6"
            />

            <!-- X-axis labels -->
            <text
              v-for="(month, index) in months"
              :key="index"
              :x="50 + index * 65"
              y="200"
              class="text-xs fill-gray-500"
              text-anchor="middle"
            >
              {{ month }}
            </text>
          </svg>
        </div>
      </div>
    </div>

    <!-- Stock Section -->
    <div class="bg-white rounded-lg shadow-sm overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200">
        <h3 class="text-lg font-semibold text-gray-900">Stok Menipis</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Kode
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Nama Barang
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Stok
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Batas
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr
              v-for="item in lowStock"
              :key="item.kode"
              class="hover:bg-gray-50"
            >
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                {{ item.kode }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ item.namaBarang }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <span
                  :class="
                    item.stok <= 5
                      ? 'text-red-500 font-semibold'
                      : 'text-gray-900'
                  "
                >
                  {{ item.stok }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ item.batas }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SalesLaporan',
  data() {
    return {
      showFilter: false,
      selectedPeriod: 'month',
      months: [
        'JAN',
        'FEB',
        'MAR',
        'APR',
        'MEI',
        'JUN',
        'JUL',
        'AUG',
        'AGS',
        'SEP',
        'OKT',
        'NOV',
        'DES',
      ],
      // Data yang sesuai dengan grafik di gambar (dimulai rendah, naik, turun, naik tinggi, turun, naik lagi)
      salesData: [8, 14, 10, 6, 16, 25, 20, 19, 35, 20, 30, 28, 29],
      lowStock: [
        {
          kode: 'BRG01',
          namaBarang: 'Indomie',
          stok: 5,
          batas: 10,
        },
      ],
    }
  },
  computed: {
    dataPoints() {
      return this.salesData.map((value, index) => ({
        x: 50 + index * 65,
        y: 160 - value * 3.5, // Adjust scaling to match chart area
      }))
    },
    chartPath() {
      if (this.dataPoints.length === 0) return ''

      let path = `M ${this.dataPoints[0].x} ${this.dataPoints[0].y}`

      // Create smooth curve using quadratic bezier curves
      for (let i = 1; i < this.dataPoints.length; i++) {
        const current = this.dataPoints[i]
        const previous = this.dataPoints[i - 1]

        if (i === 1) {
          // First curve, start with simple line
          path += ` Q ${(previous.x + current.x) / 2} ${previous.y} ${
            current.x
          } ${current.y}`
        } else {
          // Smooth curves for the rest
          const controlX = (previous.x + current.x) / 2
          const controlY = (previous.y + current.y) / 2
          path += ` Q ${controlX} ${previous.y} ${current.x} ${current.y}`
        }
      }

      return path
    },
  },
  methods: {
    selectPeriod(period) {
      this.selectedPeriod = period
      this.showFilter = false
      // Here you can add logic to update data based on selected period
    },
  },
  mounted() {
    // Close filter dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.$el.contains(e.target)) {
        this.showFilter = false
      }
    })
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside)
  },
}
</script>

<style scoped>
.sales-laporan {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
