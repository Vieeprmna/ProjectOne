// api.js - API configuration and helper functions

const API_BASE_URL =
  process.env.VUE_APP_API_BASE_URL || 'http://localhost:8000/api'

// API Helper class
class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL
  }

  // Get auth token from localStorage
  getAuthToken() {
    return localStorage.getItem('authToken')
  }

  // Get default headers with auth
  getHeaders() {
    const token = this.getAuthToken()
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    }
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const config = {
      headers: this.getHeaders(),
      ...options,
    }

    try {
      const response = await fetch(url, config)

      // Handle different response types
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`
        )
      }

      // Check if response has content
      const contentType = response.headers.get('content-type')
      if (contentType && contentType.includes('application/json')) {
        return await response.json()
      }

      return response
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error)
      throw error
    }
  }

  // GET request
  async get(endpoint) {
    return this.request(endpoint, { method: 'GET' })
  }

  // POST request
  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // PUT request
  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  // DELETE request
  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' })
  }
}

// Create API service instance
const apiService = new ApiService()

// Inventory API methods
export const inventoryApi = {
  // Get all inventory items
  async getAll() {
    return apiService.get('/inventory')
  },

  // Get single inventory item
  async getById(id) {
    return apiService.get(`/inventory/${id}`)
  },

  // Create new inventory item
  async create(itemData) {
    return apiService.post('/inventory', itemData)
  },

  // Update inventory item
  async update(id, itemData) {
    return apiService.put(`/inventory/${id}`, itemData)
  },

  // Delete inventory item
  async delete(id) {
    return apiService.delete(`/inventory/${id}`)
  },

  // Restock item
  async restock(id, amount, note = '') {
    return apiService.post(`/inventory/${id}/restock`, {
      amount: parseInt(amount),
      note,
    })
  },

  // Get low stock items
  async getLowStock(threshold = 50) {
    return apiService.get(`/inventory/low-stock?threshold=${threshold}`)
  },

  // Search inventory
  async search(query) {
    return apiService.get(`/inventory/search?q=${encodeURIComponent(query)}`)
  },
}

// Dashboard API methods
export const dashboardApi = {
  // Get dashboard statistics
  async getStats() {
    return apiService.get('/dashboard/stats')
  },

  // Get sales chart data
  async getChartData(period = 7) {
    return apiService.get(`/dashboard/chart?period=${period}`)
  },

  // Get top categories
  async getTopCategories() {
    return apiService.get('/dashboard/categories')
  },

  // Get recent activities
  async getRecentActivities(limit = 10) {
    return apiService.get(`/dashboard/activities?limit=${limit}`)
  },
}

// Sales API methods
export const salesApi = {
  // Get all sales
  async getAll(page = 1, limit = 20) {
    return apiService.get(`/sales?page=${page}&limit=${limit}`)
  },

  // Create new sale
  async create(saleData) {
    return apiService.post('/sales', saleData)
  },

  // Get sales by date range
  async getByDateRange(startDate, endDate) {
    return apiService.get(`/sales/range?start=${startDate}&end=${endDate}`)
  },

  // Get sales summary
  async getSummary(period = 'today') {
    return apiService.get(`/sales/summary?period=${period}`)
  },
}

// Auth API methods
export const authApi = {
  // Login
  async login(credentials) {
    return apiService.post('/auth/login', credentials)
  },

  // Logout
  async logout() {
    return apiService.post('/auth/logout')
  },

  // Refresh token
  async refreshToken() {
    return apiService.post('/auth/refresh')
  },

  // Get user profile
  async getProfile() {
    return apiService.get('/auth/profile')
  },
}

// Categories API methods
export const categoriesApi = {
  // Get all categories
  async getAll() {
    return apiService.get('/categories')
  },

  // Create new category
  async create(categoryData) {
    return apiService.post('/categories', categoryData)
  },

  // Update category
  async update(id, categoryData) {
    return apiService.put(`/categories/${id}`, categoryData)
  },

  // Delete category
  async delete(id) {
    return apiService.delete(`/categories/${id}`)
  },
}

// Reports API methods
export const reportsApi = {
  // Get inventory report
  async getInventoryReport(format = 'json') {
    return apiService.get(`/reports/inventory?format=${format}`)
  },

  // Get sales report
  async getSalesReport(startDate, endDate, format = 'json') {
    return apiService.get(
      `/reports/sales?start=${startDate}&end=${endDate}&format=${format}`
    )
  },

  // Get restock report
  async getRestockReport(period = '30', format = 'json') {
    return apiService.get(`/reports/restock?period=${period}&format=${format}`)
  },
}

// Error handling helper
export const handleApiError = (error) => {
  console.error('API Error:', error)

  if (error.message.includes('401')) {
    // Unauthorized - redirect to login
    localStorage.removeItem('authToken')
    window.location.href = '/login'
    return 'Session expired. Please login again.'
  }

  if (error.message.includes('403')) {
    return 'Access denied. You do not have permission to perform this action.'
  }

  if (error.message.includes('404')) {
    return 'Resource not found.'
  }

  if (error.message.includes('500')) {
    return 'Server error. Please try again later.'
  }

  return error.message || 'An unexpected error occurred. Please try again.'
}

// Export API service for direct use
export default apiService

// Example usage in components:
/*
// In your Vue component:
import { inventoryApi, handleApiError } from '@/services/api.js'

export default {
  methods: {
    async loadInventory() {
      try {
        this.inventory = await inventoryApi.getAll()
      } catch (error) {
        this.errorMessage = handleApiError(error)
      }
    },
    
    async restockItem(id, amount) {
      try {
        await inventoryApi.restock(id, amount)
        this.successMessage = 'Item restocked successfully'
      } catch (error) {
        this.errorMessage = handleApiError(error)
      }
    }
  }
}
*/
