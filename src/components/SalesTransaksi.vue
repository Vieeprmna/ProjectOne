<template>
  <div class="sales-transaksi">
    <!-- Header -->
    <div class="header-section mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Transaksi Penjualan</h1>
    </div>

    <!-- Form Input Transaksi -->
    <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ID</label>
          <input
            type="text"
            v-model="form.id"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="ID"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Nama Barang</label
          >
          <input
            type="text"
            v-model="form.namaBarang"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Nama Barang"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Harga</label
          >
          <input
            type="number"
            v-model="form.harga"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="0"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1"
            >Jumlah</label
          >
          <input
            type="number"
            v-model="form.jumlah"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="0"
          />
        </div>
        <div>
          <button
            @click="addTransaction"
            class="w-full bg-orange-400 hover:bg-orange-500 text-white font-medium py-2 px-4 rounded-md transition duration-200"
          >
            Tambah
          </button>
        </div>
      </div>
    </div>

    <!-- Tabel Transaksi -->
    <div class="bg-white rounded-lg shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-orange-100">
            <tr>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                ID
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Nama Barang
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Harga
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Jumlah
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Total
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
              >
                Aksi
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr
              v-for="(item, index) in transactions"
              :key="index"
              class="hover:bg-gray-50"
            >
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ item.id }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ item.namaBarang }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatCurrency(item.harga) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ item.jumlah }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatCurrency(item.total) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button
                  @click="removeTransaction(index)"
                  class="text-red-600 hover:text-red-800 font-medium"
                >
                  Hapus
                </button>
              </td>
            </tr>
            <tr v-if="transactions.length === 0">
              <td colspan="6" class="px-6 py-4 text-center text-gray-500">
                Belum ada transaksi
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Summary -->
      <div class="bg-gray-50 px-6 py-4 border-t">
        <div class="flex justify-between items-center">
          <div class="space-y-1">
            <div class="flex justify-between items-center w-64">
              <span class="text-sm font-medium text-gray-700">Total:</span>
              <span class="text-sm text-gray-900">{{
                formatCurrency(totalAmount)
              }}</span>
            </div>
            <div class="flex justify-between items-center w-64">
              <span class="text-sm font-medium text-gray-700">Bayar:</span>
              <input
                type="number"
                v-model="payment"
                class="text-right text-sm px-2 py-1 border border-gray-300 rounded w-32 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="0"
              />
            </div>
            <div class="flex justify-between items-center w-64">
              <span class="text-sm font-medium text-gray-700">Kembalian:</span>
              <span class="text-sm text-gray-900">{{
                formatCurrency(change)
              }}</span>
            </div>
          </div>
          <button
            @click="processPayment"
            :disabled="transactions.length === 0 || payment < totalAmount"
            class="bg-orange-400 hover:bg-orange-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-2 px-6 rounded-md transition duration-200"
          >
            Bayar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SalesTransaksi',
  data() {
    return {
      form: {
        id: '',
        namaBarang: '',
        harga: 0,
        jumlah: 1,
      },
      transactions: [
        {
          id: '1312',
          namaBarang: 'Whiskas 15g',
          harga: 25000,
          jumlah: 7,
          total: 175000,
        },
      ],
      payment: 200000,
    }
  },
  computed: {
    totalAmount() {
      return this.transactions.reduce((sum, item) => sum + item.total, 0)
    },
    change() {
      return Math.max(0, this.payment - this.totalAmount)
    },
  },
  methods: {
    addTransaction() {
      if (
        !this.form.id ||
        !this.form.namaBarang ||
        !this.form.harga ||
        !this.form.jumlah
      ) {
        alert('Mohon lengkapi semua field')
        return
      }

      const total = this.form.harga * this.form.jumlah
      this.transactions.push({
        id: this.form.id,
        namaBarang: this.form.namaBarang,
        harga: parseInt(this.form.harga),
        jumlah: parseInt(this.form.jumlah),
        total: total,
      })

      // Reset form
      this.form = {
        id: '',
        namaBarang: '',
        harga: 0,
        jumlah: 1,
      }
    },
    removeTransaction(index) {
      this.transactions.splice(index, 1)
    },
    processPayment() {
      if (this.payment >= this.totalAmount) {
        alert(
          `Pembayaran berhasil!\nTotal: ${this.formatCurrency(
            this.totalAmount
          )}\nBayar: ${this.formatCurrency(
            this.payment
          )}\nKembalian: ${this.formatCurrency(this.change)}`
        )

        // Reset after payment
        this.transactions = []
        this.payment = 0
      } else {
        alert('Jumlah pembayaran kurang!')
      }
    },
    formatCurrency(amount) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
      }).format(amount)
    },
  },
}
</script>

<style scoped>
.sales-transaksi {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
