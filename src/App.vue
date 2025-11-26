<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'
import { useUIStore } from './stores/ui'

const router = useRouter()
const auth = useAuthStore()
const ui = useUIStore()

function onLogout() {
  auth.logout()
  ui.showToast('Logged out', 'success')
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
    <header class="bg-[#000080] text-white shadow-sm dark:bg-gray-800">
      <div class="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <h1 class="text-lg font-semibold">AlienSoft Product Manager</h1>
        <nav class="flex items-center gap-3 text-sm opacity-90">
          <a href="#/products" class="hover:underline">Products</a>
          <a href="#/favorites" class="hover:underline">Favorites</a>
          <button v-if="auth.isAuthenticated" class="btn-secondary" @click="onLogout">Logout</button>
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-6xl px-4 py-6">
      <transition name="fade-slide" mode="out-in">
        <router-view />
      </transition>
    </main>

    <!-- Toasts -->
    <div class="fixed bottom-4 right-4 space-y-2 z-50">
      <div v-for="t in ui.toasts" :key="t.id" class="px-4 py-2 rounded-md shadow-sm ring-1"
           :class="{
             'bg-white text-gray-900 ring-gray-200 dark:bg-gray-800 dark:text-gray-100': t.type === 'info',
             'bg-green-600 text-white ring-green-700': t.type === 'success',
             'bg-red-600 text-white ring-red-700': t.type === 'error'
           }">
        {{ t.message }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-slide-enter-from { opacity: 0; transform: translateY(8px); }
.fade-slide-enter-active { transition: opacity 200ms ease, transform 200ms ease; }
.fade-slide-leave-to { opacity: 0; transform: translateY(-8px); }
.fade-slide-leave-active { transition: opacity 150ms ease, transform 150ms ease; }
</style>
