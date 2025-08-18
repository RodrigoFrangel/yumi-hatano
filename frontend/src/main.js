import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router' // 1. Importa o router que criamos

const app = createApp(App)

app.use(router) // 2. Diz ao Vue para usar o sistema de rotas

app.mount('#app')
