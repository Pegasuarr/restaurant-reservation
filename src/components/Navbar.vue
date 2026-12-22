<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { Menu, X, CalendarCheck, LogIn, LogOut, User } from 'lucide-vue-next'
import { useAuthStore } from '../stores/authStore'

const route = useRoute()
const router = useRouter()
const { currentUser, isAuthenticated, logout } = useAuthStore()
const mobileOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/tables', label: 'Tables' },
  { to: '/reserve', label: 'Book Table' },
  { to: '/manage', label: 'Reservations' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/contact', label: 'Contact' },
  { to: '/feedback', label: 'Feedback' },
]

function isActive(path) {
  return route.path === path
}

function closeMenu() {
  mobileOpen.value = false
}

function handleLogout() {
  logout()
  closeMenu()
  if (route.path === '/login') {
    router.push('/')
  }
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-cream-200 bg-forest-900 text-cream-50 shadow-sm">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
      <!-- Brand -->
      <RouterLink to="/" class="flex items-center gap-3 group" @click="closeMenu">
        <span
          class="flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/60 bg-forest-800 font-serif text-xl italic font-semibold text-gold-400"
        >
          O
        </span>
        <div>
          <span class="block font-serif text-lg font-semibold tracking-wide text-white">
            Olive &amp; Ember
          </span>
          <span class="block text-[10px] uppercase tracking-[0.2em] text-cream-200/80">
            Fine Dining &amp; Hearth
          </span>
        </div>
      </RouterLink>

      <!-- Desktop Navigation -->
      <nav class="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="rounded-md px-3 py-2 text-sm font-medium transition-colors"
          :class="
            isActive(link.to)
              ? 'bg-forest-800 text-gold-400'
              : 'text-cream-100/85 hover:bg-forest-800/60 hover:text-white'
          "
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <!-- Desktop CTA & Mobile Toggle -->
      <div class="flex items-center gap-2.5">
        <RouterLink
          v-if="!isAuthenticated"
          to="/login"
          class="hidden items-center gap-1.5 rounded-lg border border-cream-200/30 px-3 py-2 text-xs font-semibold text-cream-100 transition-colors hover:bg-forest-800 sm:inline-flex"
        >
          <LogIn :size="14" />
          Staff Login
        </RouterLink>
        <div v-else class="hidden items-center gap-2 sm:flex">
          <RouterLink
            to="/login"
            class="inline-flex items-center gap-1.5 rounded-lg bg-forest-800 px-3 py-1.5 text-xs font-medium text-cream-100 hover:bg-forest-700"
          >
            <User :size="13" class="text-gold-400" />
            <span>{{ currentUser.name }}</span>
          </RouterLink>
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-lg border border-cream-200/25 px-2.5 py-1.5 text-xs font-medium text-cream-200 hover:bg-forest-800 hover:text-white"
            title="Sign Out"
            @click="handleLogout"
          >
            <LogOut :size="13" />
          </button>
        </div>

        <RouterLink
          to="/reserve"
          class="hidden items-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-forest-950 transition-colors hover:bg-gold-400 sm:inline-flex"
        >
          <CalendarCheck :size="16" />
          Book a Table
        </RouterLink>

        <button
          type="button"
          class="inline-flex items-center justify-center rounded-lg p-2 text-cream-100 hover:bg-forest-800 lg:hidden"
          :aria-expanded="mobileOpen"
          aria-label="Toggle navigation menu"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" :size="22" />
          <Menu v-else :size="22" />
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div v-if="mobileOpen" class="border-t border-forest-800 bg-forest-900 px-4 pb-4 pt-2 lg:hidden">
      <nav class="flex flex-col gap-1" aria-label="Mobile Navigation">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="rounded-md px-3 py-2.5 text-sm font-medium transition-colors"
          :class="
            isActive(link.to)
              ? 'bg-forest-800 text-gold-400'
              : 'text-cream-100/90 hover:bg-forest-800/60 hover:text-white'
          "
          @click="closeMenu"
        >
          {{ link.label }}
        </RouterLink>
        <RouterLink
          to="/reserve"
          class="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-semibold text-forest-950 hover:bg-gold-400 sm:hidden"
          @click="closeMenu"
        >
          <CalendarCheck :size="16" />
          Book a Table
        </RouterLink>
        <RouterLink
          v-if="!isAuthenticated"
          to="/login"
          class="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-cream-200/30 px-4 py-2 text-sm font-medium text-cream-100 hover:bg-forest-800 sm:hidden"
          @click="closeMenu"
        >
          <LogIn :size="15" />
          Staff Login
        </RouterLink>
        <button
          v-else
          type="button"
          class="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-cream-200/30 px-4 py-2 text-sm font-medium text-cream-100 hover:bg-forest-800 sm:hidden"
          @click="handleLogout"
        >
          <LogOut :size="15" />
          Sign Out ({{ currentUser.name }})
        </button>
      </nav>
    </div>
  </header>
</template>
