<script setup>
import { ref, computed } from 'vue'
import { Search, CalendarX2 } from 'lucide-vue-next'
import ReservationCard from './ReservationCard.vue'

const props = defineProps({
  reservations: {
    type: Array,
    required: true,
  },
  selectedDate: {
    type: String,
    required: true,
  },
  selectedReservationId: {
    type: String,
    default: null,
  },
})

const emit = defineEmits([
  'select-reservation',
  'check-in',
  'confirm',
  'release',
  'edit',
  'cancel',
  'delete',
])

const activeTab = ref('upcoming')
const searchQuery = ref('')

const dateReservations = computed(() => {
  return props.reservations.filter(
    (r) => r.date === props.selectedDate && r.status !== 'Cancelled' && r.status !== 'Completed'
  )
})

const upcomingList = computed(() => {
  return dateReservations.value
    .filter((r) => r.status === 'Confirmed' || r.status === 'Pending')
    .sort((a, b) => a.time.localeCompare(b.time))
})

const seatedList = computed(() => {
  return dateReservations.value
    .filter((r) => r.status === 'Seated')
    .sort((a, b) => a.time.localeCompare(b.time))
})

const displayedList = computed(() => {
  const base = activeTab.value === 'upcoming' ? upcomingList.value : seatedList.value
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return base
  return base.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q) ||
      r.phone.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.tableNumber.toLowerCase().includes(q)
  )
})
</script>

<template>
  <aside class="flex h-full flex-col border-b border-[#ebe6da] bg-[#f8f5ec]/70 p-4 lg:border-b-0 lg:border-r lg:p-5">
    <!-- Upcoming / Seated Tabs -->
    <div class="grid grid-cols-2 gap-1 rounded-xl bg-[#ece7da] p-1">
      <button
        type="button"
        class="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all"
        :class="
          activeTab === 'upcoming'
            ? 'bg-white text-forest-950 shadow-xs'
            : 'text-stone-600 hover:text-forest-900'
        "
        @click="activeTab = 'upcoming'"
      >
        <span>Upcoming</span>
        <span
          class="rounded-full px-1.5 py-0.5 text-[10px] font-bold"
          :class="activeTab === 'upcoming' ? 'bg-forest-100 text-forest-900' : 'bg-white/60 text-stone-600'"
        >
          {{ upcomingList.length }}
        </span>
      </button>

      <button
        type="button"
        class="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all"
        :class="
          activeTab === 'seated'
            ? 'bg-white text-forest-950 shadow-xs'
            : 'text-stone-600 hover:text-forest-900'
        "
        @click="activeTab = 'seated'"
      >
        <span>Seated</span>
        <span
          class="rounded-full px-1.5 py-0.5 text-[10px] font-bold"
          :class="activeTab === 'seated' ? 'bg-emerald-100 text-emerald-800' : 'bg-white/60 text-stone-600'"
        >
          {{ seatedList.length }}
        </span>
      </button>
    </div>

    <!-- Search Reservation Input -->
    <div class="relative mt-3.5">
      <Search
        :size="15"
        class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
      />
      <input
        v-model="searchQuery"
        type="search"
        placeholder="Search guest, phone, or table..."
        class="w-full rounded-xl border border-[#e5dfd0] bg-white py-2 pl-9 pr-3 text-xs text-stone-800 placeholder-stone-400 outline-none transition-colors focus:border-forest-700"
      />
    </div>

    <!-- Reservation Cards List -->
    <div class="mt-4 flex-1 space-y-2.5 overflow-y-auto pr-0.5 lg:max-h-[540px]">
      <ReservationCard
        v-for="res in displayedList"
        :key="res.id"
        :reservation="res"
        :selected="res.id === selectedReservationId"
        @select="emit('select-reservation', $event)"
        @check-in="emit('check-in', $event)"
        @confirm="emit('confirm', $event)"
        @release="emit('release', $event)"
        @edit="emit('edit', $event)"
        @cancel="emit('cancel', $event)"
        @delete="emit('delete', $event)"
      />

      <div
        v-if="displayedList.length === 0"
        class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#dfd8c8] bg-white/50 px-4 py-10 text-center"
      >
        <CalendarX2 :size="26" class="text-stone-300" />
        <p class="mt-2 text-xs font-semibold text-stone-600">
          No {{ activeTab }} reservations
        </p>
        <p class="mt-0.5 text-[11px] text-stone-400">
          {{ searchQuery ? 'Try a different search term.' : `No guests listed for ${selectedDate}.` }}
        </p>
      </div>
    </div>
  </aside>
</template>
