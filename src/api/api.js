import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

// === AUTH ===
export const login = async ({ username, password }) => {
  const res = await api.post('/auth/login', { username, password })
  return res.data
}

// === PRODUCTS ===
export const restockProduct = async (data) => {
  // data = { barcode, nama, harga, stok }
  const res = await api.post('/products/restock', data)
  return res.data
}

// === SALES ===
export const createSale = async (items) => {
  // items = [{ barcode, qty }]
  const res = await api.post('/sales', { items })
  return res.data
}

export const getSales = async () => {
  const res = await api.get('/sales')
  return res.data
}
