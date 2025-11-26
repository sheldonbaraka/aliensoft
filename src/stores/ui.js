import { defineStore } from 'pinia'

export const useUIStore = defineStore('ui', {
  state: () => ({
    toasts: [], // { id, message, type }
    nextToastId: 1,
  }),
  actions: {
    showToast(message, type = 'info', timeout = 3000) {
      const id = this.nextToastId++
      this.toasts.push({ id, message, type })
      if (timeout) {
        setTimeout(() => this.dismissToast(id), timeout)
      }
    },
    dismissToast(id) {
      this.toasts = this.toasts.filter(t => t.id !== id)
    },
  },
})