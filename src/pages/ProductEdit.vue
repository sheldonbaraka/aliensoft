<script setup>
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'

const route = useRoute()
const router = useRouter()
const products = useProductStore()

const form = reactive({ title: '', description: '', category: '', price: null, stock: null, thumbnail: '' })

onMounted(async () => {
  await products.fetchProductById(route.params.id)
  const p = products.product
  if (p) {
    form.title = p.title
    form.description = p.description
    form.category = p.category
    form.price = p.price
    form.stock = p.stock
    form.thumbnail = p.thumbnail
  }
})

async function onSubmit() {
  const updated = await products.updateProduct(Number(route.params.id), {
    title: form.title,
    description: form.description,
    category: form.category,
    price: Number(form.price),
    stock: Number(form.stock),
    thumbnail: form.thumbnail,
  })
  router.push({ name: 'product-detail', params: { id: updated.id } })
}
</script>

<template>
  <div class="card p-6 max-w-2xl">
    <h2 class="text-2xl font-semibold text-[#000080] mb-4">Edit Product</h2>
    <form @submit.prevent="onSubmit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium" for="title">Title*</label>
        <input id="title" v-model="form.title" required class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
      </div>
      <div>
        <label class="block text-sm font-medium" for="description">Description</label>
        <textarea id="description" v-model="form.description" rows="4" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]"></textarea>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium" for="category">Category</label>
          <input id="category" v-model="form.category" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <div>
          <label class="block text-sm font-medium" for="price">Price</label>
          <input id="price" type="number" step="0.01" v-model="form.price" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <div>
          <label class="block text-sm font-medium" for="stock">Stock</label>
          <input id="stock" type="number" v-model="form.stock" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <div>
          <label class="block text-sm font-medium" for="thumbnail">Thumbnail URL</label>
          <input id="thumbnail" v-model="form.thumbnail" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
      </div>
      <div class="flex items-center gap-3">
        <button type="submit" class="btn">Save</button>
        <button type="button" class="btn-secondary" @click="router.push({ name: 'product-detail', params: { id: route.params.id } })">Cancel</button>
      </div>
    </form>
  </div>
</template>

<style scoped></style>