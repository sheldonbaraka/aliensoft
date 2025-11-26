<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'

const router = useRouter()
const products = useProductStore()

const form = reactive({
  title: '',
  description: '',
  category: '',
  price: null,
  stock: null,
  thumbnail: '',
})

async function onSubmit() {
  try {
    const created = await products.addProduct({
      title: form.title,
      description: form.description,
      category: form.category,
      price: form.price ? Number(form.price) : undefined,
      stock: form.stock ? Number(form.stock) : undefined,
      thumbnail: form.thumbnail,
    })
    router.push({ name: 'product-detail', params: { id: created.id } })
  } catch (e) {
    // error state is handled in store
  }
}
</script>

<template>
  <div class="card p-6 max-w-2xl">
  <h2 class="text-2xl font-semibold text-[#000080] mb-4">Add Product</h2>
    <form @submit.prevent="onSubmit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700" for="title">Title*</label>
  <input id="title" v-model="form.title" required class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700" for="description">Description</label>
  <textarea id="description" v-model="form.description" rows="4" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]"></textarea>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700" for="category">Category</label>
  <input id="category" v-model="form.category" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700" for="price">Price</label>
  <input id="price" type="number" step="0.01" v-model="form.price" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700" for="stock">Stock</label>
  <input id="stock" type="number" v-model="form.stock" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700" for="thumbnail">Thumbnail URL</label>
  <input id="thumbnail" v-model="form.thumbnail" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
      </div>
      <div class="flex items-center gap-3">
        <button type="submit" class="btn" :disabled="products.isLoading">Create</button>
        <button type="button" class="btn-secondary" @click="router.push({ name: 'products' })">Cancel</button>
      </div>
      <p v-if="products.error" class="text-sm text-red-600">{{ products.error }}</p>
    </form>
  </div>
</template>

<style scoped></style>