<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Users, MapPin, CalendarCheck, Filter } from 'lucide-vue-next'
import StatusBadge from '../components/StatusBadge.vue'
import {
  useReservationStore,
  TIME_SLOTS,
  getTodayISO,
} from '../stores/reservationStore'

const router = useRouter()
const { tables, isTableReserved } = useReservationStore()

const today = getTodayISO()
const selectedDate = ref(today)
const selectedTime = ref('18:30')
const minCapacity = ref(0)

// Computed list of tables with live availability status for the chosen date & time
const tablesWithStatus = computed(() => {
  return tables.value
    .filter((table) => table.capacity >= Number(minCapacity.value))
    .map((table) => {
      const reserved = isTableReserved(table.number, selectedDate.value, selectedTime.value)
      return {
        ...table,
        status: reserved ? 'Reserved' : 'Available',
      }
    })
})

const availableCount = computed(() => {
  return tablesWithStatus.value.filter((t) => t.status === 'Available').length
})

const reservedCount = computed(() => {
  return tablesWithStatus.value.filter((t) => t.status === 'Reserved').length
})

function selectTable(table) {
  if (table.status === 'Reserved') return
  router.push({
    path: '/reserve',
    query: {
      table: table.number,
      date: selectedDate.value,
      time: selectedTime.value,
    },
  })
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <!-- Header -->
    <div class="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          Floor Plan &amp; Seating
        </p>
        <h1 class="mt-1 font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
          Table Availability
        </h1>
        <p class="mt-2 text-sm text-stone-600">
          Select a date, time slot, and party size to check available tables and reserve directly.
        </p>
      </div>

      <div class="flex items-center gap-3 text-sm">
        <span class="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-800">
          {{ availableCount }} Available
        </span>
        <span class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 font-semibold text-rose-800">
          {{ reservedCount }} Reserved
        </span>
      </div>
    </div>

    <!-- Filter Controls -->
    <section class="mb-8 rounded-2xl border border-cream-200 bg-white p-5 shadow-xs">
      <div class="grid gap-4 sm:grid-cols-3">
        <div>
          <label for="avail-date" class="block text-xs font-semibold uppercase tracking-wider text-stone-600">
            Date
          </label>
          <input
            id="avail-date"
            v-model="selectedDate"
            type="date"
            :min="today"
            class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white"
          />
        </div>

        <div>
          <label for="avail-time" class="block text-xs font-semibold uppercase tracking-wider text-stone-600">
            Time Slot
          </label>
          <select
            id="avail-time"
            v-model="selectedTime"
            class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white"
          >
            <option v-for="slot in TIME_SLOTS" :key="slot" :value="slot">
              {{ slot }}
            </option>
          </select>
        </div>

        <div>
          <label for="avail-cap" class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-600">
            <Filter :size="13" /> Minimum Capacity
          </label>
          <select
            id="avail-cap"
            v-model.number="minCapacity"
            class="mt-1.5 w-full rounded-lg border border-cream-300 bg-cream-50/40 px-3.5 py-2 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white"
          >
            <option :value="0">All Table Sizes (2–10 seats)</option>
            <option :value="2">2+ Guests</option>
            <option :value="4">4+ Guests</option>
            <option :value="6">6+ Guests</option>
            <option :value="8">8+ Guests</option>
          </select>
        </div>
      </div>
    </section>

    <!-- Table Grid -->
    <div v-if="tablesWithStatus.length > 0" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="table in tablesWithStatus"
        :key="table.number"
        class="flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition-colors"
        :class="
          table.status === 'Available'
            ? 'border-cream-200 hover:border-forest-600'
            : 'border-rose-200/80 bg-cream-50/70'
        "
      >
        <div>
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="text-xs font-bold uppercase tracking-widest text-gold-600">
                Table {{ table.number }}
              </span>
              <h2 class="mt-0.5 font-serif text-xl font-bold text-forest-900">
                {{ table.name }}
              </h2>
            </div>
            <StatusBadge :status="table.status" />
          </div>

          <p class="mt-3 text-sm leading-relaxed text-stone-600">
            {{ table.description }}
          </p>

          <div class="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-stone-600">
            <span class="inline-flex items-center gap-1.5 rounded-md bg-cream-100 px-2.5 py-1">
              <Users :size="14" class="text-forest-800" />
              Up to {{ table.capacity }} guests
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-md bg-cream-100 px-2.5 py-1">
              <MapPin :size="14" class="text-forest-800" />
              {{ table.zone }}
            </span>
          </div>
        </div>

        <div class="mt-6 border-t border-cream-200 pt-4">
          <button
            v-if="table.status === 'Available'"
            type="button"
            class="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-forest-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
            @click="selectTable(table)"
          >
            <CalendarCheck :size="16" />
            Select Table {{ table.number }}
          </button>
          <button
            v-else
            type="button"
            disabled
            class="inline-flex w-full cursor-not-allowed items-center justify-center rounded-lg border border-stone-200 bg-stone-100 px-4 py-2.5 text-sm font-medium text-stone-400"
          >
            Reserved for {{ selectedTime }}
          </button>
        </div>
      </article>
    </div>

    <div v-else class="rounded-2xl border border-cream-200 bg-white p-12 text-center">
      <p class="font-serif text-lg font-semibold text-forest-900">No tables match that capacity.</p>
      <p class="mt-1 text-sm text-stone-500">Try lowering the minimum capacity filter.</p>
    </div>
  </div>
</template>
