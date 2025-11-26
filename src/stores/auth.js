import { defineStore } from 'pinia'
import api from '../api/client'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null,
    user: null,
    isLoading: false,
    error: null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  actions: {
    signUpLocal(account) {
      try {
        const payload = {
          username: account.username,
          // Note: plaintext for demo; do not use in production
          password: account.password,
          email: account.email || '',
          firstName: account.firstName || '',
          lastName: account.lastName || '',
          image: '',
        }
        localStorage.setItem('localUser', JSON.stringify(payload))
        return true
      } catch (e) {
        this.error = 'Failed to save account locally'
        return false
      }
    },
    loginLocal(credentials) {
      try {
        const raw = localStorage.getItem('localUser')
        if (!raw) return false
        const saved = JSON.parse(raw)
        if (saved.username === credentials.username && saved.password === credentials.password) {
          this.token = 'local-token'
          this.user = {
            id: 0,
            username: saved.username,
            email: saved.email,
            firstName: saved.firstName,
            lastName: saved.lastName,
            image: saved.image,
          }
          localStorage.setItem('auth', JSON.stringify({ token: this.token, user: this.user }))
          return true
        }
        return false
      } catch (e) {
        return false
      }
    },
    restoreSession() {
      const raw = localStorage.getItem('auth')
      if (raw) {
        try {
          const parsed = JSON.parse(raw)
          this.token = parsed.token || null
          this.user = parsed.user || null
        } catch (e) {
          console.error('Failed to parse auth from storage', e)
        }
      }
    },
    async login(credentials) {
      this.isLoading = true
      this.error = null
      try {
        // Try local login first (if signed up locally)
        const localOk = this.loginLocal(credentials)
        if (localOk) {
          return true
        }
        const { data } = await api.post('/auth/login', {
          username: credentials.username,
          password: credentials.password,
          expiresInMins: 60,
        }, { withCredentials: true })
        this.token = data.accessToken
        this.user = {
          id: data.id,
          username: data.username,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          image: data.image,
        }
        localStorage.setItem('auth', JSON.stringify({ token: this.token, user: this.user }))
        return true
      } catch (err) {
        this.error = err?.response?.data?.message || 'Login failed'
        return false
      } finally {
        this.isLoading = false
      }
    },
    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('auth')
    },
  },
})