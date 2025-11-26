import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({ ids: [] }),
  getters: {
    isFavorited: (state) => (id) => state.ids.includes(Number(id)),
  },
  actions: {
    init() {
      try {
        const raw = localStorage.getItem('favorites')
        if (raw) {
          const parsed = JSON.parse(raw)
          this.ids = Array.isArray(parsed) ? parsed.map(Number) : []
        }
      } catch (_) {}
    },
    persist() {
      localStorage.setItem('favorites', JSON.stringify(this.ids))
    },
    toggle(id) {
      id = Number(id)
      if (this.ids.includes(id)) {
        this.ids = this.ids.filter(x => x !== id)
      } else {
        this.ids.push(id)
      }
      this.persist()
    },
    clear() {
      this.ids = []
      this.persist()
    }
  }
})