<template>
  <div class="min-h-screen bg-orange-300 flex items-center justify-center p-4">
    <div
      class="bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl w-full flex"
    >
      <!-- Left side - Illustration -->
      <div
        class="hidden md:flex md:w-1/2 bg-gray-50 items-center justify-center p-8"
      >
        <div class="text-center">
          <!-- Cat illustration placeholder - you can replace with actual image -->
          <div
            class="w-64 h-64 mx-auto mb-4 bg-gray-200 rounded-lg flex items-center justify-center"
          >
            <svg
              class="w-32 h-32 text-gray-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"
              ></path>
            </svg>
          </div>
          <!-- Heart decoration -->
          <div class="flex justify-center">
            <svg
              class="w-8 h-8 text-pink-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                clip-rule="evenodd"
              ></path>
            </svg>
          </div>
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
export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: '',
      isLoading: false,
      errorMessage: '',
      successMessage: '',
    }
  },
  mounted() {
    // Clear any existing error messages
    this.clearMessages()

    // Check if already authenticated
    if (this.checkAuth()) {
      this.$router.push('/dashboard')
    }
  },
  methods: {
    async handleLogin() {
      // Prevent double submission
      if (this.isLoading) return

      // Clear previous messages
      this.clearMessages()

      // Basic validation
      if (!this.username.trim() || !this.password.trim()) {
        this.errorMessage = 'Please fill in all fields'
        return
      }

      this.isLoading = true

      try {
        // Simulate API call - Replace with your actual login logic
        await this.simulateLoginAPI()

        // For development/testing purposes - Remove this in production
        if (this.username === 'admin' && this.password === 'admin') {
          // Generate a mock token
          const mockToken = 'mock-jwt-token-' + Date.now()

          // Store authentication token
          localStorage.setItem('authToken', mockToken)
          localStorage.setItem('username', this.username)

          this.successMessage = 'Login successful! Redirecting...'

          // Redirect to dashboard after short delay
          setTimeout(() => {
            this.$router.push('/dashboard')
          }, 1000)
        } else {
          throw new Error('Invalid username or password')
        }

        // Real API implementation would look like this:
        /*
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: this.username,
            password: this.password
          })
        })

        const data = await response.json()

        if (response.ok) {
          // Store authentication token
          localStorage.setItem('authToken', data.token)
          localStorage.setItem('username', data.username)
          
          this.successMessage = 'Login successful! Redirecting...'
          
          // Redirect to dashboard
          setTimeout(() => {
            this.$router.push('/dashboard')
          }, 1000)
        } else {
          throw new Error(data.message || 'Login failed')
        }
        */
      } catch (error) {
        console.error('Login error:', error)
        this.errorMessage = error.message || 'Login failed. Please try again.'
      } finally {
        this.isLoading = false
      }
    },

    async simulateLoginAPI() {
      // Simulate network delay
      return new Promise((resolve) => setTimeout(resolve, 1500))
    },

    clearMessages() {
      this.errorMessage = ''
      this.successMessage = ''
    },

    checkAuth() {
      const token = localStorage.getItem('authToken')
      return !!token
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
