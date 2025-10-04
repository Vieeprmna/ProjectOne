// main.js - dengan router terpisah
import { createApp } from 'vue'
import App from './App.vue'
import './assets/style/main.css'
import router from './route/index' // import dari file terpisah
import Vue3Toastify from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'
import '@fortawesome/fontawesome-free/css/all.min.css'

const app = createApp(App)
app.use(Vue3Toastify, {
  autoClose: 3000,
  position: 'top-right',
})
app.use(router)
app.mount('#app')
