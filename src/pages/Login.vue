<template>
  <div class="min-h-screen bg-orange-300 flex items-center justify-center p-4">
    <div
      class="bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl w-full flex"
    >
      <!-- Left side - Illustration (pakai gambar) -->
      <div
        class="hidden md:flex md:w-1/2 bg-gray-50 items-center justify-center p-8"
      >
        <div class="text-center">
          <img
            src="../assets/image/kucing-login.png"
            alt="Login Illustration"
            class="w-[500px] h-[500px] object-contain mx-auto"
          />
        </div>
      </div>

      <!-- Right side - Login Form -->
      <div
        class="w-full md:w-1/2 bg-orange-400 p-8 flex flex-col justify-center"
      >
        <div class="max-w-sm mx-auto w-full">
          <!-- Error Message -->
          <div
            v-if="errorMessage"
            class="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-md"
          >
            {{ errorMessage }}
          </div>

          <!-- Success Message -->
          <div
            v-if="successMessage"
            class="mb-4 p-3 bg-green-100 border border-green-300 text-green-700 rounded-md"
          >
            {{ successMessage }}
          </div>

          <form @submit.prevent="handleLogin" class="space-y-6">
            <!-- Username Field -->
            <div>
              <label
                for="username"
                class="block text-sm font-medium text-white mb-2"
              >
                Username
              </label>
              <input
                id="username"
                v-model="username"
                type="text"
                placeholder="username"
                class="w-full px-4 py-3 border border-orange-300 rounded-md focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent bg-white text-gray-700 placeholder-gray-400"
                required
                :disabled="isLoading"
              />
            </div>

            <!-- Password Field -->
            <div>
              <label
                for="password"
                class="block text-sm font-medium text-white mb-2"
              >
                Password
              </label>
              <input
                id="password"
                v-model="password"
                type="password"
                placeholder="password"
                class="w-full px-4 py-3 border border-orange-300 rounded-md focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent bg-white text-gray-700 placeholder-gray-400"
                required
                :disabled="isLoading"
              />
            </div>

            <!-- Login Button -->
            <div class="pt-4">
              <button
                type="submit"
                class="w-full bg-white text-orange-400 font-medium py-3 px-4 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                :disabled="isLoading"
              >
                <span v-if="isLoading" class="flex items-center justify-center">
                  <svg
                    class="animate-spin -ml-1 mr-3 h-5 w-5 text-orange-400"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      class="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      stroke-width="4"
                    ></circle>
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Loading...
                </span>
                <span v-else>Login</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { login } from '../api/api.js'
import { toast } from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'

export default {
  name: 'LoginPage',
  data() {
    return {
      username: '',
      password: '',
      isLoading: false,
    }
  },
  methods: {
    async handleLogin() {
      if (this.isLoading) return

      if (!this.username.trim() || !this.password.trim()) {
        toast.error('Please fill in all fields')
        return
      }

      this.isLoading = true

      try {
        const data = await login({
          username: this.username,
          password: this.password,
        })

        // simpan token biar Auth Guard bisa jalan
        localStorage.setItem('authToken', data.token)
        localStorage.setItem('username', data.username)

        toast.success('Login successful! Redirecting...')

        // ✅ redirect ke LandingPage
        setTimeout(() => {
          this.$router.push('/landing')
        }, 1000)
      } catch (error) {
        console.error('Login error:', error)
        toast.error(
          error.response?.data?.error || error.message || 'Login failed.'
        )
      } finally {
        this.isLoading = false
      }
    },
  },
}
</script>

<style scoped>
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
