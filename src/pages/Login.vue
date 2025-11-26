<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useUIStore } from '../stores/ui'

const router = useRouter()
const auth = useAuthStore()
const ui = useUIStore()

const form = reactive({ username: '', password: '' })

async function onSubmit() {
  const ok = await auth.login(form)
  if (ok) {
    ui.showToast('Welcome back!', 'success')
    router.push({ name: 'products' })
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-[60vh]">
    <div class="card w-full max-w-md p-6">
      <h2 class="text-2xl font-semibold text-[#000080] mb-4">Login</h2>
      <form @submit.prevent="onSubmit" class="space-y-4">
        <div>
          <label for="username" class="block text-sm font-medium text-gray-700">Username</label>
          <input id="username" v-model="form.username" type="text" required class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
          <input id="password" v-model="form.password" type="password" required class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <button type="submit" class="btn w-full" :disabled="auth.isLoading">
          <span v-if="!auth.isLoading">Login</span>
          <span v-else>Logging in...</span>
        </button>
        <p v-if="auth.error" class="text-sm text-red-600">{{ auth.error }}</p>
        <p class="text-sm text-gray-600 text-center">
          Don’t have an account?
          <a href="#/signup" class="underline text-[#000080]">Sign up</a>
        </p>
      </form>
    </div>
  </div>
</template>

<style scoped></style>