import { defineStore } from 'pinia'
import api from '../api/client'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [],
    product: null,
    isLoading: false,
    error: null,
    query: '',
  }),
  getters: {
    filteredProducts(state) {
      const q = state.query.trim().toLowerCase()
      if (!q) return state.products
      return state.products.filter(p => p.title.toLowerCase().includes(q))
    },
  },
  actions: {
    async fetchProducts({ limit = 20, skip = 0 } = {}) {
      this.isLoading = true
      this.error = null
      try {
        const { data } = await api.get(`/products?limit=${limit}&skip=${skip}`)
        const list = data.products || []
        if (skip > 0) {
          this.products = [...this.products, ...list]
        } else {
          this.products = list
        }
      } catch (err) {
        this.error = 'Failed to load products'
      } finally {
        this.isLoading = false
      }
    },
    async fetchProductById(id) {
      this.isLoading = true
      this.error = null
      try {
        const { data } = await api.get(`/products/${id}`)
        this.product = data
        // also update list copy
        const idx = this.products.findIndex(p => p.id === data.id)
        if (idx >= 0) this.products[idx] = data
      } catch (err) {
        this.error = 'Failed to load product'
      } finally {
        this.isLoading = false
      }
    },
    async addProduct(payload) {
      this.isLoading = true
      this.error = null
      try {
        const { data } = await api.post('/products/add', payload)
        this.products.unshift(data)
        return data
      } catch (err) {
        this.error = 'Failed to add product'
        throw err
      } finally {
        this.isLoading = false
      }
    },
    async updateProduct(id, payload) {
      this.isLoading = true
      this.error = null
      try {
        const { data } = await api.put(`/products/${id}`, payload)
        this.product = data
        const idx = this.products.findIndex(p => p.id === id)
        if (idx >= 0) this.products[idx] = data
        return data
      } catch (err) {
        this.error = 'Failed to update product'
        throw err
      } finally {
        this.isLoading = false
      }
    },
    async deleteProduct(id) {
      this.isLoading = true
      this.error = null
      try {
        await api.delete(`/products/${id}`)
        this.products = this.products.filter(p => p.id !== id)
        this.product = null
        return true
      } catch (err) {
        this.error = 'Failed to delete product'
        return false
      } finally {
        this.isLoading = false
      }
    },
  },
})