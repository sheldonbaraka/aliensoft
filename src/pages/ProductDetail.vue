<script setup>
import { onMounted, computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import Modal from '../components/Modal.vue'

const route = useRoute()
const router = useRouter()
const products = useProductStore()

const id = computed(() => route.params.id)

onMounted(async () => {
  await products.fetchProductById(id.value)
})

async function onDelete() {
  showDelete.value = true
}

const showDelete = ref(false)
async function confirmDelete() {
  const ok = await products.deleteProduct(Number(id.value))
  showDelete.value = false
  if (ok) router.push({ name: 'products' })
}
</script>

<template>
  <div>
    <button class="btn-secondary mb-4" @click="router.push({ name: 'products' })">← Back to Home</button>
    <div class="card p-6">
      <div v-if="products.isLoading" class="text-gray-500">Loading...</div>
      <div v-else-if="products.product" class="space-y-4">
        <div class="flex items-start gap-6">
          <img :src="products.product.thumbnail" alt="thumbnail" class="w-40 h-40 object-cover rounded-md ring-1 ring-gray-200" />
          <div class="flex-1">
            <h2 class="text-2xl font-semibold text-gray-900">{{ products.product.title }}</h2>
            <p class="text-gray-600">{{ products.product.description }}</p>
          </div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div><span class="font-medium">Category:</span> {{ products.product.category }}</div>
          <div><span class="font-medium">Price:</span> ${{ products.product.price }}</div>
          <div><span class="font-medium">Stock:</span> {{ products.product.stock }}</div>
          <div v-if="products.product.rating"><span class="font-medium">Rating:</span> {{ products.product.rating }}</div>
          <div v-if="products.product.discountPercentage"><span class="font-medium">Discount:</span> {{ products.product.discountPercentage }}%</div>
        </div>

        <div class="flex gap-3">
          <button class="btn" @click="onDelete">Delete</button>
          <!-- Optional Edit could be added here -->
        </div>
      </div>
      <div v-else class="text-red-600">{{ products.error || 'Product not found' }}</div>
    </div>
  </div>
  <Modal :show="showDelete" title="Delete product?" @close="showDelete = false">
    <p class="text-sm mb-4">This action cannot be undone.</p>
    <div class="flex gap-3 justify-end">
      <button class="btn-secondary" @click="showDelete = false">Cancel</button>
      <button class="btn" @click="confirmDelete">Delete</button>
    </div>
  </Modal>
  
</template>

<style scoped></style>