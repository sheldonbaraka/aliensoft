<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useUIStore } from '../stores/ui'

const router = useRouter()
const auth = useAuthStore()
const ui = useUIStore()

const form = reactive({
  username: '',
  password: '',
  email: '',
  firstName: '',
  lastName: '',
})

async function onSubmit() {
  const ok = await auth.signUpLocal({
    username: form.username,
    password: form.password,
    email: form.email,
    firstName: form.firstName,
    lastName: form.lastName,
  })
  if (ok) {
    // Immediately log in with saved credentials
    const logged = await auth.loginLocal({ username: form.username, password: form.password })
    if (logged) {
      ui.showToast('Account created', 'success')
      router.push({ name: 'products' })
    }
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-[60vh]">
    <div class="card w-full max-w-md p-6">
      <h2 class="text-2xl font-semibold text-[#000080] mb-4">Sign Up</h2>
      <form @submit.prevent="onSubmit" class="space-y-4">
        <div>
          <label for="username" class="block text-sm font-medium text-gray-700">Username*</label>
          <input id="username" v-model="form.username" type="text" required class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700">Password*</label>
          <input id="password" v-model="form.password" type="password" required class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
          <input id="email" v-model="form.email" type="email" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label for="firstName" class="block text-sm font-medium text-gray-700">First name</label>
            <input id="firstName" v-model="form.firstName" type="text" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
          </div>
          <div>
            <label for="lastName" class="block text-sm font-medium text-gray-700">Last name</label>
            <input id="lastName" v-model="form.lastName" type="text" class="mt-1 block w-full rounded-md border-gray-300 focus:border-[#000080] focus:ring-[#000080]" />
          </div>
        </div>
        <button type="submit" class="btn w-full">Create Account</button>
        <p class="text-xs text-gray-500">Your account is saved on this device for quick sign-in.</p>
      </form>
    </div>
  </div>
</template>

<style scoped></style>