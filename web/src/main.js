import { createApp } from 'vue'

import App from './App.vue'
import router from './router'
import { iniciarSmoothScroll, vReveal } from './motion'

import 'primeicons/primeicons.css'
import './style.css'

const app = createApp(App)

app.use(router)
app.directive('reveal', vReveal)

iniciarSmoothScroll()

app.mount('#app')
