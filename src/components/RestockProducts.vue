<!-- RestockProducts.vue -->
<template>
  <div class="bg-orange-300 min-h-screen p-6">
    <!-- Header with Add Button -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">List Product</h1>
      <button
        @click="showAddModal = true"
        class="bg-white hover:bg-gray-50 text-gray-800 px-4 py-2 rounded-lg shadow flex items-center space-x-2"
      >
        <PlusIcon class="w-5 h-5" />
        <span>Tambah</span>
      </button>
    </div>

    <!-- Product Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-orange-400">
          <tr>
            <th class="px-4 py-3 text-left text-white font-medium">ID</th>
            <th class="px-4 py-3 text-left text-white font-medium">
              Nama Barang
            </th>
            <th class="px-4 py-3 text-left text-white font-medium">
              Jumlah Stock
            </th>
            <th class="px-4 py-3 text-left text-white font-medium">Harga</th>
            <th class="px-4 py-3 text-left text-white font-medium">Berat</th>
            <th class="px-4 py-3 text-left text-white font-medium">
              Tanggal Masuk
            </th>
            <th class="px-4 py-3 text-left text-white font-medium">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="product in products"
            :key="product.id"
            class="border-b border-gray-200 hover:bg-gray-50"
          >
            <td class="px-4 py-3 text-gray-700">{{ product.id }}</td>
            <td class="px-4 py-3 text-gray-700">{{ product.name }}</td>
            <td class="px-4 py-3 text-gray-700">{{ product.stock }}</td>
            <td class="px-4 py-3 text-gray-700">
              {{ formatCurrency(product.price) }}cd
            </td>
            <td class="px-4 py-3 text-gray-700">{{ product.weight }}</td>
            <td class="px-4 py-3 text-gray-700">{{ product.dateAdded }}</td>
            <td class="px-4 py-3">
              <div class="flex space-x-2">
                <button
                  @click="editProduct(product)"
                  class="text-blue-600 hover:text-blue-800"
                >
                  <PencilIcon class="w-4 h-4" />
                </button>
                <button
                  @click="deleteProduct(product.id)"
                  class="text-red-600 hover:text-red-800"
                >
                  <TrashIcon class="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="products.length === 0">
            <td colspan="7" class="px-4 py-8 text-center text-gray-500">
              Tidak ada data produk
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Add/Edit Product Modal -->
    <div
      v-if="showAddModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold">
            {{ isEditing ? 'Edit Produk' : 'Tambah Produk Baru' }}
          </h3>
          <button @click="closeModal" class="text-gray-500 hover:text-gray-700">
            <XMarkIcon class="w-6 h-6" />
          </button>
        </div>

        <form @submit.prevent="saveProduct" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Nama Barang</label
            >
            <input
              v-model="form.name"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Jumlah Stock</label
            >
            <input
              v-model.number="form.stock"
              type="number"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Harga</label
            >
            <input
              v-model.number="form.price"
              type="number"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Berat</label
            >
            <input
              v-model="form.weight"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div class="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
            >
              {{ isEditing ? 'Update' : 'Simpan' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'

export default {
  name: 'RestockProducts',
  components: {
    PlusIcon,
    PencilIcon,
    TrashIcon,
    XMarkIcon,
  },
  setup() {
    const products = ref([
      {
        id: 1,
        name: 'Produk A',
        stock: 50,
        price: 25000,
        weight: '500gr',
        dateAdded: '2023-03-01',
      },
      {
        id: 2,
        name: 'Produk B',
        stock: 30,
        price: 35000,
        weight: '750gr',
        dateAdded: '2023-03-02',
      },
    ])

    const showAddModal = ref(false)
    const isEditing = ref(false)
    const editingId = ref(null)

    const form = reactive({
      name: '',
      stock: 0,
      price: 0,
      weight: '',
    })

    const formatCurrency = (amount) => {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
      }).format(amount)
    }

    const resetForm = () => {
      form.name = ''
      form.stock = 0
      form.price = 0
      form.weight = ''
    }

    const closeModal = () => {
      showAddModal.value = false
      isEditing.value = false
      editingId.value = null
      resetForm()
    }

    const editProduct = (product) => {
      isEditing.value = true
      editingId.value = product.id
      form.name = product.name
      form.stock = product.stock
      form.price = product.price
      form.weight = product.weight
      showAddModal.value = true
    }

    const saveProduct = () => {
      if (isEditing.value) {
        const index = products.value.findIndex((p) => p.id === editingId.value)
        if (index !== -1) {
          products.value[index] = {
            ...products.value[index],
            name: form.name,
            stock: form.stock,
            price: form.price,
            weight: form.weight,
          }
        }
      } else {
        const newProduct = {
          id: Date.now(),
          name: form.name,
          stock: form.stock,
          price: form.price,
          weight: form.weight,
          dateAdded: new Date().toISOString().split('T')[0],
        }
        products.value.push(newProduct)
      }
      closeModal()
    }

    const deleteProduct = (id) => {
      if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
        products.value = products.value.filter((p) => p.id !== id)
      }
    }

    return {
      products,
      showAddModal,
      isEditing,
      form,
      formatCurrency,
      closeModal,
      editProduct,
      saveProduct,
      deleteProduct,
    }
  },
}
</script>
