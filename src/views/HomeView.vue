<script setup>
import { RouterLink } from 'vue-router'
import {
  CalendarCheck,
  UtensilsCrossed,
  Clock,
  MapPin,
  Sparkles,
  Users,
  Award,
  ArrowRight,
} from 'lucide-vue-next'
import { useReservationStore } from '../stores/reservationStore'

const { availableTablesTodayCount, averageRating, tables } = useReservationStore()

const services = [
  {
    icon: UtensilsCrossed,
    title: 'Wood-Fired Seasonal Kitchen',
    description:
      'Locally sourced produce, line-caught seafood, and heritage meats prepared daily over white oak embers.',
  },
  {
    icon: Users,
    title: 'Intimate & Group Dining',
    description:
      'From candlelit two-tops by the window to our 10-seat private dining room for celebrations and team dinners.',
  },
  {
    icon: Sparkles,
    title: 'Instant Table Selection',
    description:
      'Browse real-time table availability across our Main Hall, Garden Patio, and Chef’s Counter before you arrive.',
  },
  {
    icon: Award,
    title: 'Curated Hospitality',
    description:
      'Dietary preferences, allergies, and special occasions are noted directly with your booking for seamless service.',
  },
]
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-forest-900 text-cream-50">
      <div
        class="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8"
      >
        <div class="lg:col-span-7">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-800/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold-400"
          >
            Seasonal Dining · City Centre
          </span>
          <h1 class="mt-5 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Gather around the <span class="italic text-gold-400">warmth</span> of good company.
          </h1>
          <p class="mt-5 max-w-xl text-base leading-relaxed text-cream-200/90 sm:text-lg">
            Welcome to Olive &amp; Ember. Reserve your preferred table online in moments, explore our
            dining spaces, and let our kitchen craft an unforgettable evening.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <RouterLink
              to="/reserve"
              class="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-6 py-3.5 text-sm font-semibold text-forest-950 shadow-sm transition-colors hover:bg-gold-400"
            >
              <CalendarCheck :size="18" />
              Book a Table Now
            </RouterLink>
            <RouterLink
              to="/tables"
              class="inline-flex items-center gap-2 rounded-lg border border-cream-200/30 bg-forest-800/60 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
            >
              View Table Availability
              <ArrowRight :size="16" />
            </RouterLink>
          </div>

          <div class="mt-10 grid grid-cols-3 gap-6 border-t border-forest-800 pt-8 sm:max-w-md">
            <div>
              <p class="font-serif text-2xl font-bold text-gold-400">{{ tables.length }}</p>
              <p class="text-xs text-cream-200/75">Dining Tables</p>
            </div>
            <div>
              <p class="font-serif text-2xl font-bold text-gold-400">
                {{ availableTablesTodayCount }}
              </p>
              <p class="text-xs text-cream-200/75">Available Today</p>
            </div>
            <div>
              <p class="font-serif text-2xl font-bold text-gold-400">{{ averageRating }} ★</p>
              <p class="text-xs text-cream-200/75">Guest Rating</p>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="overflow-hidden rounded-2xl border border-gold-400/25 bg-forest-800 p-3 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
              alt="Warmly lit dining room at Olive & Ember restaurant"
              class="h-72 w-full rounded-xl object-cover sm:h-96"
            />
            <div class="mt-3 flex items-center justify-between px-2 py-1 text-xs text-cream-200/90">
              <span class="flex items-center gap-1.5">
                <Clock :size="14" class="text-gold-400" />
                Open Daily · 11:30 AM – 10:30 PM
              </span>
              <span class="flex items-center gap-1.5">
                <MapPin :size="14" class="text-gold-400" />
                12 Riverside Ave
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Restaurant Introduction & Services -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          Our Philosophy &amp; Services
        </p>
        <h2 class="mt-2 font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
          Crafted for unhurried dining
        </h2>
        <p class="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
          Whether you are planning a quiet lunch, a celebratory dinner, or a private group gathering,
          our dining room and online reservation system make every visit effortless.
        </p>
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="service in services"
          :key="service.title"
          class="rounded-xl border border-cream-200 bg-white p-6 shadow-xs"
        >
          <div
            class="flex h-11 w-11 items-center justify-center rounded-lg bg-forest-50 text-forest-800"
          >
            <component :is="service.icon" :size="20" />
          </div>
          <h3 class="mt-4 font-serif text-lg font-semibold text-forest-900">
            {{ service.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-stone-600">
            {{ service.description }}
          </p>
        </article>
      </div>
    </section>

    <!-- Dining Information & CTA Banner -->
    <section class="border-y border-cream-200 bg-cream-100/70">
      <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div
          class="flex flex-col items-start justify-between gap-8 rounded-2xl border border-cream-300 bg-white p-8 shadow-xs md:flex-row md:items-center md:p-10"
        >
          <div class="max-w-xl">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Reserve Your Seat
            </p>
            <h2 class="mt-2 font-serif text-2xl font-bold text-forest-900 sm:text-3xl">
              Planning dinner tonight or this weekend?
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-stone-600">
              Check live table capacities for 2 to 10 guests, choose your preferred seating zone, and
              receive instant booking confirmation.
            </p>
          </div>
          <div class="flex flex-wrap gap-3">
            <RouterLink
              to="/reserve"
              class="inline-flex items-center gap-2 rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
            >
              Reserve a Table
              <ArrowRight :size="16" />
            </RouterLink>
            <RouterLink
              to="/dashboard"
              class="inline-flex items-center gap-2 rounded-lg border border-cream-300 bg-cream-50 px-5 py-3 text-sm font-semibold text-forest-900 transition-colors hover:bg-cream-100"
            >
              Staff Dashboard
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
