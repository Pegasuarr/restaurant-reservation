<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { Lock, Mail, UserCheck, AlertCircle, Sparkles } from 'lucide-vue-next'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const { login, isAuthenticated, currentUser, logout } = useAuthStore()

const email = ref('')
const password = ref('')
const role = ref('Floor Manager')
const errorMessage = ref('')

function fillDemoCredentials() {
  email.value = 'host@oliveandember.com'
  password.value = 'olive2026'
  role.value = 'Floor Manager'
  errorMessage.value = ''
}

function handleSubmit() {
  errorMessage.value = ''

  if (!email.value.trim() || !password.value.trim()) {
    errorMessage.value = 'Please enter both your email and password.'
    return
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    errorMessage.value = 'Please enter a valid email address.'
    return
  }

  if (password.value.trim().length < 4) {
    errorMessage.value = 'Password must be at least 4 characters.'
    return
  }

  const rawName = email.value.split('@')[0].replace(/[._-]/g, ' ')
  const formattedName = rawName
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')

  login({
    email: email.value,
    name: formattedName,
    role: role.value,
  })

  router.push('/dashboard')
}

function handleLogout() {
  logout()
}
</script>

<template>
  <div class="flex min-h-[calc(100vh-4.5rem)] items-center justify-center bg-[#c8d5c3] px-4 py-12">
    <div class="w-full max-w-md overflow-hidden rounded-3xl border border-[#e3decb] bg-[#fcfbf7] shadow-xl">
      <!-- Top Brand Header -->
      <div class="border-b border-[#ebe6da] bg-forest-900 px-8 py-7 text-center text-cream-50">
        <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/60 bg-forest-800 font-serif text-2xl font-semibold italic text-gold-400">
          O
        </div>
        <p class="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-400">
          Olive &amp; Ember · Staff Portal
        </p>
        <h1 class="mt-1 font-serif text-2xl font-bold text-white">
          {{ isAuthenticated ? 'Staff Session Active' : 'Welcome Back' }}
        </h1>
        <p class="mt-1 text-xs text-cream-200/80">
          Sign in to manage floor tables, seating, and reservations.
        </p>
      </div>

      <!-- Already Signed In View -->
      <div v-if="isAuthenticated" class="space-y-5 p-8 text-center">
        <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
          <UserCheck :size="26" />
        </div>
        <div>
          <p class="font-serif text-lg font-bold text-forest-950">{{ currentUser.name }}</p>
          <p class="text-xs text-stone-500">{{ currentUser.email }} · {{ currentUser.role }}</p>
        </div>

        <div class="flex flex-col gap-2.5 pt-2">
          <RouterLink
            to="/dashboard"
            class="w-full rounded-2xl bg-forest-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
          >
            Open Floor Plan Dashboard
          </RouterLink>
          <button
            type="button"
            class="w-full rounded-2xl border border-[#e3decb] bg-white py-2.5 text-xs font-semibold text-stone-700 hover:bg-cream-100"
            @click="handleLogout"
          >
            Sign Out
          </button>
        </div>
      </div>

      <!-- Login Form (LocalStorage-only, no backend/DB) -->
      <form v-else class="space-y-4 p-8" @submit.prevent="handleSubmit" @input="errorMessage = ''" novalidate>
        <div>
          <label for="login-email" class="block text-xs font-semibold text-stone-700">
            Staff Email
          </label>
          <div class="relative mt-1">
            <Mail :size="15" class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              id="login-email"
              v-model="email"
              type="email"
              placeholder="host@oliveandember.com"
              class="w-full rounded-xl border border-[#e2dccb] bg-white py-2.5 pl-10 pr-3.5 text-sm text-stone-800 outline-none focus:border-forest-700"
            />
          </div>
        </div>

        <div>
          <label for="login-password" class="block text-xs font-semibold text-stone-700">
            Password
          </label>
          <div class="relative mt-1">
            <Lock :size="15" class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              id="login-password"
              v-model="password"
              type="password"
              placeholder="Enter password"
              class="w-full rounded-xl border border-[#e2dccb] bg-white py-2.5 pl-10 pr-3.5 text-sm text-stone-800 outline-none focus:border-forest-700"
            />
          </div>
        </div>

        <div>
          <label for="login-role" class="block text-xs font-semibold text-stone-700">
            Staff Role
          </label>
          <select
            id="login-role"
            v-model="role"
            class="mt-1 w-full rounded-xl border border-[#e2dccb] bg-white px-3.5 py-2.5 text-sm text-stone-800 outline-none focus:border-forest-700"
          >
            <option value="Floor Manager">Floor Manager</option>
            <option value="Host / Reception">Host / Reception</option>
            <option value="Server">Server</option>
          </select>
        </div>

        <div
          v-if="errorMessage"
          role="alert"
          class="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
        >
          <AlertCircle :size="15" class="mt-0.5 shrink-0" />
          <span>{{ errorMessage }}</span>
        </div>

        <button
          type="submit"
          class="w-full rounded-2xl bg-forest-900 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-forest-800"
        >
          Sign In to Dashboard
        </button>

        <button
          type="button"
          class="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-[#e2dccb] bg-white py-2.5 text-xs font-semibold text-forest-800 transition-colors hover:bg-cream-100"
          @click="fillDemoCredentials"
        >
          <Sparkles :size="14" class="text-gold-600" />
          Use Demo Staff Credentials
        </button>

        <p class="pt-1 text-center text-[11px] text-stone-400">
          Client-side demo session stored in browser LocalStorage.
        </p>
      </form>
    </div>
  </div>
</template>
