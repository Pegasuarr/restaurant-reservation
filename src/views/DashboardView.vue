<script setup>
import { RouterLink } from 'vue-router'
import {
  ClipboardList,
  CalendarDays,
  CheckCircle,
  Clock,
  Plus,
  Users,
  ArrowRight,
} from 'lucide-vue-next'
import StatCard from '../components/StatCard.vue'
import StatusBadge from '../components/StatusBadge.vue'
import { useReservationStore, getTodayISO } from '../stores/reservationStore'

const {
  tables,
  totalReservations,
  todayReservations,
  availableTablesTodayCount,
  reservedTablesTodayCount,
  recentReservations,
  averageRating,
  feedbackList,
} = useReservationStore()

const today = getTodayISO()
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          Operations Overview · {{ today }}
        </p>
        <h1 class="mt-1 font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
          Staff Dashboard
        </h1>
        <p class="mt-2 text-sm text-stone-600">
          Live summary of reservations, table occupancy, and recent guest bookings.
        </p>
      </div>

      <div class="flex flex-wrap gap-3">
        <RouterLink
          to="/tables"
          class="inline-flex items-center gap-2 rounded-lg border border-cream-300 bg-white px-4 py-2.5 text-sm font-semibold text-forest-900 hover:bg-cream-100"
        >
          Check Tables
        </RouterLink>
        <RouterLink
          to="/reserve"
          class="inline-flex items-center gap-2 rounded-lg bg-forest-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-800"
        >
          <Plus :size="16" />
          New Reservation
        </RouterLink>
      </div>
    </div>

    <!-- Key Statistics Cards -->
    <section class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Reservations"
        :value="totalReservations"
        subtitle="All stored bookings"
        tone="forest"
      >
        <template #icon><ClipboardList :size="22" /></template>
      </StatCard>

      <StatCard
        title="Today's Reservations"
        :value="todayReservations.length"
        subtitle="Scheduled for today"
        tone="gold"
      >
        <template #icon><CalendarDays :size="22" /></template>
      </StatCard>

      <StatCard
        title="Available Tables"
        :value="availableTablesTodayCount"
        :subtitle="`Out of ${tables.length} total tables`"
        tone="emerald"
      >
        <template #icon><CheckCircle :size="22" /></template>
      </StatCard>

      <StatCard
        title="Reserved Tables"
        :value="reservedTablesTodayCount"
        subtitle="Booked for today"
        tone="rose"
      >
        <template #icon><Clock :size="22" /></template>
      </StatCard>
    </section>

    <!-- Main Dashboard Content -->
    <div class="mt-8 grid gap-6 lg:grid-cols-12">
      <!-- Recent Reservations -->
      <section class="rounded-2xl border border-cream-200 bg-white p-6 shadow-xs lg:col-span-8">
        <div class="mb-5 flex items-center justify-between">
          <div>
            <h2 class="font-serif text-xl font-bold text-forest-900">Recent Reservations</h2>
            <p class="text-xs text-stone-500">Latest 5 bookings recorded in the system</p>
          </div>
          <RouterLink
            to="/manage"
            class="inline-flex items-center gap-1 text-xs font-semibold text-forest-800 hover:underline"
          >
            Manage All
            <ArrowRight :size="14" />
          </RouterLink>
        </div>

        <div v-if="recentReservations.length > 0" class="divide-y divide-cream-100">
          <div
            v-for="res in recentReservations"
            :key="res.id"
            class="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
          >
            <div class="flex items-center gap-3.5">
              <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-50 font-serif text-sm font-bold text-forest-900"
              >
                {{ res.tableNumber }}
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <p class="text-sm font-semibold text-forest-900">{{ res.name }}</p>
                  <span class="font-mono text-[11px] text-stone-400">{{ res.id }}</span>
                </div>
                <p class="text-xs text-stone-500">
                  {{ res.date }} at {{ res.time }} ·
                  <span class="inline-flex items-center gap-1">
                    <Users :size="11" /> {{ res.guests }} guests
                  </span>
                </p>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <StatusBadge :status="res.status" />
              <RouterLink
                :to="{ path: '/reserve', query: { edit: res.id } }"
                class="text-xs font-semibold text-stone-600 hover:text-forest-900"
              >
                Edit
              </RouterLink>
            </div>
          </div>
        </div>

        <div v-else class="py-10 text-center text-sm text-stone-500">
          No reservations recorded yet.
        </div>
      </section>

      <!-- Side Summary Panel -->
      <aside class="space-y-5 lg:col-span-4">
        <div class="rounded-2xl border border-cream-200 bg-white p-6 shadow-xs">
          <h2 class="font-serif text-xl font-bold text-forest-900">Guest Satisfaction</h2>
          <p class="mt-1 text-xs text-stone-500">Based on {{ feedbackList.length }} reviews</p>
          <div class="mt-4 flex items-baseline gap-2">
            <span class="font-serif text-4xl font-bold text-gold-600">{{ averageRating }}</span>
            <span class="text-sm text-stone-500">/ 5.0 ★</span>
          </div>
          <RouterLink
            to="/feedback"
            class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-forest-800 hover:underline"
          >
            View Guest Feedback →
          </RouterLink>
        </div>

        <div class="rounded-2xl border border-cream-200 bg-forest-900 p-6 text-cream-100">
          <h3 class="font-serif text-lg font-semibold text-white">Quick Staff Actions</h3>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li>
              <RouterLink to="/manage" class="block rounded-lg bg-forest-800 px-3.5 py-2 hover:bg-forest-700">
                → Update Reservation Statuses
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/tables" class="block rounded-lg bg-forest-800 px-3.5 py-2 hover:bg-forest-700">
                → Inspect Floor Table Status
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/contact" class="block rounded-lg bg-forest-800 px-3.5 py-2 hover:bg-forest-700">
                → View Customer Inquiries
              </RouterLink>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</template>
