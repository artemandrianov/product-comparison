import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

import '@/assets/styles/global.css';
import '@/assets/styles/variables.css';

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.mount('#app')
