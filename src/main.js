import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router/index.js'
import { useAuthStore } from './stores/auth.js'
import { useFavoritesStore } from './stores/favorites.js'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)

// Restore session and set up route guards
const auth = useAuthStore()
auth.restoreSession()

// Initialize favorites
const fav = useFavoritesStore()
fav.init()

router.beforeEach((to, from, next) => {
  const isAuth = auth.isAuthenticated
  if (!isAuth && to.name !== 'login' && to.name !== 'signup') {
    next({ name: 'login' })
    return
  }
  if (isAuth && (to.name === 'login' || to.name === 'signup')) {
    next({ name: 'products' })
    return
  }
  next()
})

app.mount('#app')
