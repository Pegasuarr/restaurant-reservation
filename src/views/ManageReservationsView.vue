<script setup>
import { ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  XCircle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-vue-next'
import StatusBadge from '../components/StatusBadge.vue'
import {
  useReservationStore,
  RESERVATION_STATUSES,
} from '../stores/reservationStore'

const router = useRouter()
const {
  reservations,
  updateReservationStatus,
  deleteReservation,
  resetDemoData,
} = useReservationStore()

const searchQuery = ref('')
const statusFilter = ref('All')
const actionNotice = ref('')

const filteredReservations = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return reservations.value.filter((r) => {
    const matchesStatus =
      statusFilter.value === 'All' || r.status === statusFilter.value
    const matchesSearch =
      !query ||
      r.id.toLowerCase().includes(query) ||
      r.name.toLowerCase().includes(query) ||
      r.email.toLowerCase().includes(query) ||
      r.phone.toLowerCase().includes(query) ||
      r.tableNumber.toLowerCase().includes(query)
    return matchesStatus && matchesSearch
  })
})

function handleEdit(id) {
  router.push({ path: '/reserve', query: { edit: id } })
}

function handleStatusChange(id, event) {
  const nextStatus = event.target.value
  updateReservationStatus(id, nextStatus)
  actionNotice.value = `Reservation ${id} status updated to ${nextStatus}.`
}

function handleCancel(id) {
  updateReservationStatus(id, 'Cancelled')
  actionNotice.value = `Reservation ${id} has been cancelled.`
}

function handleDelete(id, name) {
  if (confirm(`Delete reservation ${id} for ${name}? This cannot be undone.`)) {
    deleteReservation(id)
    actionNotice.value = `Reservation ${id} was permanently deleted.`
  }
}

function handleResetDemo() {
  if (confirm('Restore sample demonstration reservations, feedback, and messages?')) {
    resetDemoData()
    actionNotice.value = 'Sample demonstration data has been restored.'
  }
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <!-- Page Header -->
    <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          Staff Operations
        </p>
        <h1 class="mt-1 font-serif text-3xl font-bold text-forest-900 sm:text-4xl">
          Reservation Management
        </h1>
        <p class="mt-2 text-sm text-stone-600">
          Search, update status, edit, cancel, or remove customer bookings.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg border border-cream-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-cream-100"
          @click="handleResetDemo"
        >
          <RotateCcw :size="14" />
          Reset Demo Data
        </button>
        <RouterLink
          to="/reserve"
          class="inline-flex items-center gap-2 rounded-lg bg-forest-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-800"
        >
          <Plus :size="16" />
          New Reservation
        </RouterLink>
      </div>
    </div>

    <!-- Action Notice -->
    <div
      v-if="actionNotice"
      role="status"
      class="mb-6 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
    >
      <div class="flex items-center gap-2">
        <CheckCircle2 :size="17" class="shrink-0 text-emerald-700" />
        <span>{{ actionNotice }}</span>
      </div>
      <button
        type="button"
        class="text-xs font-semibold text-emerald-800 hover:underline"
        @click="actionNotice = ''"
      >
        Dismiss
      </button>
    </div>

    <!-- Search & Filter Bar -->
    <section class="rounded-2xl border border-cream-200 bg-white shadow-xs">
      <div class="flex flex-col gap-4 border-b border-cream-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div class="relative flex-1 sm:max-w-sm">
          <Search
            :size="16"
            class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
          />
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search by ID, guest name, email, phone, or table..."
            class="w-full rounded-lg border border-cream-300 bg-cream-50/50 py-2 pl-10 pr-3.5 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white"
          />
        </div>

        <div class="flex items-center gap-3">
          <label for="status-filter" class="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Status:
          </label>
          <select
            id="status-filter"
            v-model="statusFilter"
            class="rounded-lg border border-cream-300 bg-cream-50/50 px-3 py-2 text-sm text-stone-800 outline-none focus:border-forest-700 focus:bg-white"
          >
            <option value="All">All Statuses</option>
            <option v-for="st in RESERVATION_STATUSES" :key="st" :value="st">
              {{ st }}
            </option>
          </select>
          <span class="text-xs text-stone-500">
            {{ filteredReservations.length }} of {{ reservations.length }}
          </span>
        </div>
      </div>

      <!-- Reservations Table -->
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-cream-200 bg-cream-100/60 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              <th class="px-4 py-3.5">Reservation ID</th>
              <th class="px-4 py-3.5">Customer Name</th>
              <th class="px-4 py-3.5">Email</th>
              <th class="px-4 py-3.5">Phone</th>
              <th class="px-4 py-3.5">Date</th>
              <th class="px-4 py-3.5">Time</th>
              <th class="px-4 py-3.5">Guests</th>
              <th class="px-4 py-3.5">Table</th>
              <th class="px-4 py-3.5">Status</th>
              <th class="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-cream-100">
            <tr
              v-for="res in filteredReservations"
              :key="res.id"
              class="hover:bg-cream-50/70"
            >
              <td class="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-forest-800">
                {{ res.id }}
              </td>
              <td class="px-4 py-3.5">
                <p class="font-semibold text-forest-900">{{ res.name }}</p>
                <p v-if="res.specialRequests" class="mt-0.5 max-w-[200px] truncate text-xs text-stone-500" :title="res.specialRequests">
                  Note: {{ res.specialRequests }}
                </p>
              </td>
              <td class="whitespace-nowrap px-4 py-3.5 text-stone-600">{{ res.email }}</td>
              <td class="whitespace-nowrap px-4 py-3.5 text-stone-600">{{ res.phone }}</td>
              <td class="whitespace-nowrap px-4 py-3.5 text-stone-700">{{ res.date }}</td>
              <td class="whitespace-nowrap px-4 py-3.5 text-stone-700">{{ res.time }}</td>
              <td class="whitespace-nowrap px-4 py-3.5 text-stone-700">{{ res.guests }}</td>
              <td class="whitespace-nowrap px-4 py-3.5 font-semibold text-forest-900">
                {{ res.tableNumber }}
              </td>
              <td class="whitespace-nowrap px-4 py-3.5">
                <div class="flex items-center gap-2">
                  <StatusBadge :status="res.status" />
                  <select
                    :value="res.status"
                    aria-label="Update reservation status"
                    class="rounded border border-cream-300 bg-white px-2 py-1 text-xs text-stone-700 outline-none focus:border-forest-700"
                    @change="handleStatusChange(res.id, $event)"
                  >
                    <option v-for="st in RESERVATION_STATUSES" :key="st" :value="st">
                      {{ st }}
                    </option>
                  </select>
                </div>
              </td>
              <td class="whitespace-nowrap px-4 py-3.5 text-right">
                <div class="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    title="Edit reservation"
                    class="rounded-md bg-cream-100 p-2 text-forest-800 hover:bg-cream-200"
                    @click="handleEdit(res.id)"
                  >
                    <Pencil :size="15" />
                  </button>
                  <button
                    v-if="res.status !== 'Cancelled'"
                    type="button"
                    title="Cancel reservation"
                    class="rounded-md bg-amber-50 p-2 text-amber-700 hover:bg-amber-100"
                    @click="handleCancel(res.id)"
                  >
                    <XCircle :size="15" />
                  </button>
                  <button
                    type="button"
                    title="Delete reservation"
                    class="rounded-md bg-rose-50 p-2 text-rose-700 hover:bg-rose-100"
                    @click="handleDelete(res.id, res.name)"
                  >
                    <Trash2 :size="15" />
                  </button>
                </div>
              </td>
            </tr>

            <tr v-if="filteredReservations.length === 0">
              <td colspan="10" class="px-4 py-12 text-center text-stone-500">
                No reservations match your search or filter.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
