<script setup>
import { onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useFavoritesStore } from '../stores/favorites'

const router = useRouter()
const products = useProductStore()
const favorites = useFavoritesStore()

const uiState = reactive({ view: 'grid', loaded: 0, limit: 20, sort: 'title' })

onMounted(() => {
  products.fetchProducts({ limit: uiState.limit, skip: 0 })
  uiState.loaded = uiState.limit
})

function goToNew() {
  router.push({ name: 'product-new' })
}

function viewProduct(id) {
  router.push({ name: 'product-detail', params: { id } })
}

async function loadMore() {
  await products.fetchProducts({ limit: uiState.limit, skip: uiState.loaded })
  uiState.loaded += uiState.limit
}

function toggleFavorite(id) {
  favorites.toggle(id)
}

function sorted(list) {
  const arr = [...list]
  switch (uiState.sort) {
    case 'price-asc': return arr.sort((a,b)=>a.price-b.price)
    case 'price-desc': return arr.sort((a,b)=>b.price-a.price)
    case 'title': default: return arr.sort((a,b)=>a.title.localeCompare(b.title))
  }
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <div class="flex-1 max-w-sm">
        <label class="sr-only" for="search">Search</label>
        <input id="search" v-model="products.query" type="text" placeholder="Search by title" class="block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
      </div>
      <div class="flex items-center gap-3">
        <select v-model="uiState.sort" class="rounded-md border-gray-300 text-sm focus:border-[#000080] focus:ring-[#000080]">
          <option value="title">Sort: Title</option>
          <option value="price-asc">Sort: Price Low → High</option>
          <option value="price-desc">Sort: Price High → Low</option>
        </select>
        <button class="btn-secondary" @click="uiState.view = uiState.view === 'grid' ? 'table' : 'grid'">
          {{ uiState.view === 'grid' ? 'Table View' : 'Grid View' }}
        </button>
        <button class="btn" @click="goToNew">Add New Product</button>
      </div>
    </div>

    <div class="card overflow-hidden p-4">
      <div v-if="products.isLoading && products.products.length === 0" class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div v-for="i in 8" :key="i" class="h-40 rounded-md bg-gray-100 dark:bg-gray-700 animate-pulse"></div>
      </div>
      <div v-else>
        <div v-if="uiState.view === 'grid'" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div v-for="p in sorted(products.filteredProducts)" :key="p.id" class="interactive p-3 rounded-md ring-1 ring-gray-200 dark:ring-gray-700 bg-white dark:bg-gray-800">
            <div class="relative">
            <img :src="p.thumbnail" alt="thumb" class="h-32 w-full object-cover rounded-md ring-1 ring-gray-200" />
            <button class="absolute top-2 right-2 rounded-full bg-white/80 dark:bg-gray-700/80 p-2 hover:scale-105 transition"
                    :class="favorites.isFavorited(p.id) ? 'text-red-600' : 'text-gray-600'" @click.stop="toggleFavorite(p.id)">
              <span v-if="favorites.isFavorited(p.id)">♥</span>
              <span v-else>♡</span>
            </button>
            </div>
            <div class="mt-2">
              <div class="font-medium">{{ p.title }}</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">${{ p.price }} • {{ p.category }}</div>
            </div>
            <button class="btn-secondary mt-2" @click="viewProduct(p.id)">View</button>
          </div>
        </div>
        <div v-else>
          <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead class="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th class="px-4 py-3 text-left text-xs font-medium">Product</th>
                <th class="px-4 py-3 text-left text-xs font-medium">Category</th>
                <th class="px-4 py-3 text-left text-xs font-medium">Price</th>
                <th class="px-4 py-3 text-left text-xs font-medium">Stock</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
              <tr v-for="p in sorted(products.filteredProducts)" :key="p.id" class="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td class="px-4 py-3">
                  <div class="flex items-center gap-3">
                    <img :src="p.thumbnail" alt="thumb" class="h-10 w-10 rounded-full object-cover ring-1 ring-gray-200" />
                    <div>
                      <div class="font-medium">{{ p.title }}</div>
                      <div class="text-sm text-gray-600 dark:text-gray-400">{{ p.description?.slice(0, 100) }}<span v-if="p.description && p.description.length > 100">...</span></div>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3 text-sm">{{ p.category }}</td>
                <td class="px-4 py-3 text-sm">${{ p.price }}</td>
                <td class="px-4 py-3 text-sm">{{ p.stock }}</td>
                <td class="px-4 py-3 text-sm text-right">
                  <div class="flex items-center justify-end gap-2">
                    <button class="btn-secondary" @click="viewProduct(p.id)">View</button>
                    <button class="btn-secondary" @click="toggleFavorite(p.id)" :class="favorites.isFavorited(p.id) ? 'text-red-600' : ''">Fav</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div v-if="products.error" class="p-4 text-sm text-red-600">{{ products.error }}</div>
      <div class="mt-4 flex justify-center">
        <button class="btn" @click="loadMore">Load more</button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>