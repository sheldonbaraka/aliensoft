<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useFavoritesStore } from '../stores/favorites'

const router = useRouter()
const products = useProductStore()
const favorites = useFavoritesStore()

onMounted(async () => {
  if (products.products.length === 0) {
    await products.fetchProducts({ limit: 20, skip: 0 })
  }
})

function viewProduct(id) {
  router.push({ name: 'product-detail', params: { id } })
}
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-2xl font-semibold">Favorites</h2>
    <div v-if="favorites.ids.length === 0" class="text-gray-600">No favorites yet. Add some from the products list.</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div v-for="id in favorites.ids" :key="id" class="interactive p-3 rounded-md ring-1 ring-gray-200 dark:ring-gray-700 bg-white dark:bg-gray-800 cursor-pointer" @click="viewProduct(id)">
        <img :src="products.products.find(p=>p.id===id)?.thumbnail" alt="thumb" class="h-32 w-full object-cover rounded-md ring-1 ring-gray-200" />
        <div class="mt-2">
          <div class="font-medium">{{ products.products.find(p=>p.id===id)?.title || 'Product' }}</div>
          <div class="text-sm text-gray-600 dark:text-gray-400">{{ products.products.find(p=>p.id===id)?.category }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>