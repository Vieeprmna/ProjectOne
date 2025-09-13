import { createApp } from 'vue'
import App from './App.vue'
import './assets/style/main.css' // Import TailwindCSS
import router from './route'

const app = createApp(App)

app.use(router)

app.mount('#app')
