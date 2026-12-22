<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X, CalendarCheck } from 'lucide-vue-next'

const route = useRoute()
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
      <div class="flex items-center gap-3">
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
      </nav>
    </div>
  </header>
</template>
