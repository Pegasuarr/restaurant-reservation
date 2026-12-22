<script setup>
import { computed } from 'vue'
import RestaurantTable from './RestaurantTable.vue'
import TableStatusLegend from './TableStatusLegend.vue'

const props = defineProps({
  area: {
    type: String,
    required: true, // 'All Zones' or one of the 6 zone names
  },
  tables: {
    type: Array,
    required: true,
  },
  selectedDate: {
    type: String,
    required: true,
  },
  selectedTime: {
    type: String,
    default: '',
  },
  highlightedTableNumber: {
    type: String,
    default: null,
  },
  getTableStatus: {
    type: Function,
    required: true,
  },
  getTableReservation: {
    type: Function,
    required: true,
  },
})

const emit = defineEmits(['select-table'])

const visibleTables = computed(() => {
  if (props.area === 'All Zones') return props.tables
  return props.tables.filter((t) => t.zone === props.area)
})

function tableEntry(tableNumber) {
  const table = props.tables.find((t) => t.number === tableNumber)
  if (!table) return null
  const timeFilter = props.selectedTime || null
  return {
    table,
    status: props.getTableStatus(table.number, props.selectedDate, timeFilter),
    reservation: props.getTableReservation(table.number, props.selectedDate, timeFilter),
  }
}

function zoneTables(zoneName) {
  return props.tables
    .filter((t) => t.zone === zoneName)
    .map((t) => tableEntry(t.number))
    .filter(Boolean)
}

const statusCounts = computed(() => {
  const counts = {
    Reservation: 0,
    Confirmed: 0,
    'Checked-in': 0,
    Free: 0,
    Blocked: 0,
  }
  const timeFilter = props.selectedTime || null
  for (const t of visibleTables.value) {
    const st = props.getTableStatus(t.number, props.selectedDate, timeFilter)
    if (counts[st] !== undefined) {
      counts[st] += 1
    }
  }
  return counts
})

const totalSeats = computed(() => {
  return visibleTables.value.reduce((sum, t) => sum + Number(t.capacity || 0), 0)
})

function isZoneDimmed(zoneName) {
  return props.area !== 'All Zones' && props.area !== zoneName
}
</script>

<template>
  <div class="flex flex-col gap-3.5">
    <!-- Status Legend ABOVE the Floor Plan -->
    <TableStatusLegend :counts="statusCounts" />

    <!-- Architectural Restaurant Floor Plan -->
    <div
      class="relative overflow-hidden rounded-3xl border-[6px] border-[#d6cebc] shadow-inner"
      style="
        background-color: #efe7d6;
        background-image:
          repeating-linear-gradient(90deg, rgba(168, 134, 92, 0.08) 0px, rgba(168, 134, 92, 0.08) 1px, transparent 1px, transparent 54px),
          repeating-linear-gradient(0deg, rgba(168, 134, 92, 0.05) 0px, rgba(168, 134, 92, 0.05) 1px, transparent 1px, transparent 130px);
      "
    >
      <!-- Top Architectural Windows + Soft Daylight -->
      <div class="pointer-events-none absolute inset-x-8 top-0 z-10 flex justify-between gap-4">
        <div class="flex gap-3">
          <div class="h-2.5 w-24 rounded-b-md border border-[#b4c6c3] bg-[#dce9e6]/90 shadow-[0_8px_22px_rgba(255,252,240,0.9)]"></div>
          <div class="h-2.5 w-24 rounded-b-md border border-[#b4c6c3] bg-[#dce9e6]/90 shadow-[0_8px_22px_rgba(255,252,240,0.9)] hidden sm:block"></div>
        </div>
        <div class="flex gap-3">
          <div class="h-2.5 w-24 rounded-b-md border border-[#b4c6c3] bg-[#dce9e6]/90 shadow-[0_8px_22px_rgba(255,252,240,0.9)] hidden md:block"></div>
          <div class="h-2.5 w-24 rounded-b-md border border-[#b4c6c3] bg-[#dce9e6]/90 shadow-[0_8px_22px_rgba(255,252,240,0.9)]"></div>
        </div>
      </div>

      <!-- Subtle Warm Ambient Lighting Halos -->
      <div class="pointer-events-none absolute left-1/3 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-100/35 blur-3xl"></div>
      <div class="pointer-events-none absolute right-1/4 bottom-1/4 h-56 w-56 rounded-full bg-amber-100/30 blur-3xl"></div>

      <!-- Summary Header Bar -->
      <div class="relative z-10 flex items-center justify-between px-5 pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-500">
        <span>{{ area }} · {{ visibleTables.length }} Tables · {{ totalSeats }} Seats</span>
        <span class="rounded-full border border-[#d9d0be] bg-white/75 px-2.5 py-0.5 text-[9px] text-stone-500">
          Architectural Top-Down View
        </span>
      </div>

      <!-- Main 6-Zone Architectural Grid -->
      <div class="relative z-10 grid grid-cols-1 gap-4 p-4 sm:p-6 xl:grid-cols-12">
        <!-- ZONE 1: WINDOW DINING (T1, T2) -->
        <section
          class="relative rounded-2xl border border-[#dfd6c3] bg-[#f4ede0]/65 p-4 transition-opacity duration-200 xl:col-span-5"
          :class="isZoneDimmed('Window') ? 'opacity-30' : 'opacity-100'"
        >
          <div class="mb-2 flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-forest-800/80">
              1. Window Dining
            </span>
            <span class="text-[10px] text-stone-400">Courtyard View</span>
          </div>
          <div class="flex flex-wrap items-center justify-around gap-4 py-1">
            <RestaurantTable
              v-for="entry in zoneTables('Window')"
              :key="entry.table.number"
              :table="entry.table"
              :status="entry.status"
              :reservation="entry.reservation"
              :highlighted="highlightedTableNumber === entry.table.number"
              @click="emit('select-table', entry.table)"
            />
          </div>
        </section>

        <!-- ZONE 3: GARDEN PATIO (T5, T6) -->
        <section
          class="relative rounded-2xl border border-[#c9d3be] bg-[#e5ebdc]/70 p-4 transition-opacity duration-200 xl:col-span-7"
          style="
            background-image: linear-gradient(90deg, rgba(120, 140, 110, 0.06) 1px, transparent 1px), linear-gradient(rgba(120, 140, 110, 0.06) 1px, transparent 1px);
            background-size: 32px 32px;
          "
          :class="isZoneDimmed('Garden Patio') ? 'opacity-30' : 'opacity-100'"
        >
          <!-- Indoor / Patio Olive Plants -->
          <svg width="36" height="36" viewBox="0 0 46 46" class="pointer-events-none absolute right-3 top-2.5 opacity-90" aria-hidden="true">
            <circle cx="23" cy="23" r="13" fill="#c9b99f" stroke="#9e8b70" stroke-width="1.2" />
            <ellipse cx="16" cy="18" rx="7" ry="4.5" transform="rotate(-25 16 18)" fill="#6d8f6e" />
            <ellipse cx="30" cy="18" rx="7" ry="4.5" transform="rotate(25 30 18)" fill="#5c7d5d" />
            <ellipse cx="18" cy="29" rx="7" ry="4.5" transform="rotate(20 18 29)" fill="#5c7d5d" />
            <ellipse cx="29" cy="29" rx="7" ry="4.5" transform="rotate(-20 29 29)" fill="#7da07e" />
            <circle cx="23" cy="23" r="5.5" fill="#88ab89" />
          </svg>

          <div class="mb-2 flex items-center justify-between pr-9">
            <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-forest-800/80">
              3. Garden Patio
            </span>
            <span class="text-[10px] text-stone-500">Terrace Stone</span>
          </div>
          <div class="flex flex-wrap items-center justify-around gap-5 py-1">
            <RestaurantTable
              v-for="entry in zoneTables('Garden Patio')"
              :key="entry.table.number"
              :table="entry.table"
              :status="entry.status"
              :reservation="entry.reservation"
              :highlighted="highlightedTableNumber === entry.table.number"
              @click="emit('select-table', entry.table)"
            />
          </div>
        </section>

        <!-- ZONE 2: MAIN DINING (T3, T4, T7) -->
        <section
          class="relative rounded-2xl border border-[#dfd6c3] bg-[#f5efe3]/55 p-4 transition-opacity duration-200 xl:col-span-8"
          :class="isZoneDimmed('Main Dining') ? 'opacity-30' : 'opacity-100'"
        >
          <div class="mb-2 flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-forest-800/80">
              2. Main Dining
            </span>
            <span class="text-[10px] text-stone-400">Central Oak Floor · Walking Aisles</span>
          </div>
          <div class="flex flex-wrap items-center justify-around gap-6 py-2">
            <RestaurantTable
              v-for="entry in zoneTables('Main Dining')"
              :key="entry.table.number"
              :table="entry.table"
              :status="entry.status"
              :reservation="entry.reservation"
              :highlighted="highlightedTableNumber === entry.table.number"
              @click="emit('select-table', entry.table)"
            />
          </div>
        </section>

        <!-- ZONE 5: KITCHEN AREA & CHEF'S COUNTER (T9) -->
        <section
          class="relative flex flex-col justify-between rounded-2xl border border-[#d6cebc] bg-[#e9e1d0]/80 p-4 transition-opacity duration-200 xl:col-span-4"
          :class="isZoneDimmed(&quot;Chef's Counter&quot;) ? 'opacity-30' : 'opacity-100'"
        >
          <div class="mb-2 flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-forest-800/80">
              5. Chef's Counter
            </span>
            <span class="text-[10px] text-stone-500">Wood-Fired Kitchen</span>
          </div>

          <!-- Kitchen Area Architectural Block -->
          <div class="mb-3 rounded-xl border border-[#cfc6b4] bg-[#ded6c5] px-3 py-2.5 text-center shadow-inner">
            <div class="flex items-center justify-center gap-2">
              <span class="h-2 w-2 rounded-full bg-amber-600/80"></span>
              <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600">
                Open Kitchen &amp; Hearth
              </span>
            </div>
            <div class="mt-1.5 flex justify-center gap-2">
              <span class="h-1.5 w-8 rounded-full bg-stone-400/50"></span>
              <span class="h-1.5 w-12 rounded-full bg-stone-400/50"></span>
              <span class="h-1.5 w-8 rounded-full bg-stone-400/50"></span>
            </div>
          </div>

          <div class="flex items-center justify-center">
            <RestaurantTable
              v-for="entry in zoneTables(&quot;Chef's Counter&quot;)"
              :key="entry.table.number"
              :table="entry.table"
              :status="entry.status"
              :reservation="entry.reservation"
              :highlighted="highlightedTableNumber === entry.table.number"
              @click="emit('select-table', entry.table)"
            />
          </div>
        </section>

        <!-- ZONE 4: PRIVATE ALCOVE (T8) -->
        <section
          class="relative rounded-2xl border-2 border-[#d4c8b2] bg-[#eae1ce]/70 p-4 transition-opacity duration-200 xl:col-span-6"
          :class="isZoneDimmed('Private Alcove') ? 'opacity-30' : 'opacity-100'"
        >
          <!-- Decorative Woven Rug Under T8 -->
          <div class="pointer-events-none absolute inset-x-8 inset-y-9 rounded-2xl border border-[#cfc2a8] bg-[#e2d6be]/50"></div>

          <div class="relative z-10 mb-2 flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-forest-800/80">
              4. Private Alcove
            </span>
            <span class="text-[10px] text-stone-500">Semi-Private</span>
          </div>
          <div class="relative z-10 flex items-center justify-center py-1">
            <RestaurantTable
              v-for="entry in zoneTables('Private Alcove')"
              :key="entry.table.number"
              :table="entry.table"
              :status="entry.status"
              :reservation="entry.reservation"
              :highlighted="highlightedTableNumber === entry.table.number"
              @click="emit('select-table', entry.table)"
            />
          </div>
        </section>

        <!-- ZONE 6: PRIVATE DINING (T10) -->
        <section
          class="relative rounded-2xl border-2 border-[#cfc3ac] bg-[#e7decb]/75 p-4 transition-opacity duration-200 xl:col-span-6"
          :class="isZoneDimmed('Private Dining') ? 'opacity-30' : 'opacity-100'"
        >
          <!-- Decorative Banquet Rug & Plant -->
          <div class="pointer-events-none absolute inset-x-6 inset-y-9 rounded-2xl border border-[#c9bba0] bg-[#ded1b7]/50"></div>
          <svg width="34" height="34" viewBox="0 0 46 46" class="pointer-events-none absolute bottom-2.5 right-3 opacity-85" aria-hidden="true">
            <circle cx="23" cy="23" r="13" fill="#c9b99f" stroke="#9e8b70" stroke-width="1.2" />
            <ellipse cx="16" cy="18" rx="7" ry="4.5" transform="rotate(-25 16 18)" fill="#6d8f6e" />
            <ellipse cx="30" cy="18" rx="7" ry="4.5" transform="rotate(25 30 18)" fill="#5c7d5d" />
            <ellipse cx="18" cy="29" rx="7" ry="4.5" transform="rotate(20 18 29)" fill="#5c7d5d" />
            <ellipse cx="29" cy="29" rx="7" ry="4.5" transform="rotate(-20 29 29)" fill="#7da07e" />
            <circle cx="23" cy="23" r="5.5" fill="#88ab89" />
          </svg>

          <div class="relative z-10 mb-2 flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-forest-800/80">
              6. Private Dining
            </span>
            <span class="text-[10px] text-stone-500">Banquet Room</span>
          </div>
          <div class="relative z-10 flex items-center justify-center py-1">
            <RestaurantTable
              v-for="entry in zoneTables('Private Dining')"
              :key="entry.table.number"
              :table="entry.table"
              :status="entry.status"
              :reservation="entry.reservation"
              :highlighted="highlightedTableNumber === entry.table.number"
              @click="emit('select-table', entry.table)"
            />
          </div>
        </section>
      </div>

      <!-- Bottom Architectural Bar: Reception Counter & Restaurant Entrance -->
      <div class="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#ded5c2]/80 bg-[#e6ddca]/60 px-5 py-3">
        <!-- Reception Counter -->
        <div class="flex items-center gap-3">
          <div class="flex h-7 w-24 items-center justify-center rounded-lg border border-[#755030] bg-gradient-to-b from-[#b98c5c] to-[#966a3f] text-[9px] font-bold uppercase tracking-wider text-cream-50 shadow-xs">
            Reception
          </div>
          <span class="text-[10px] font-medium text-stone-600">Host Stand</span>
        </div>

        <!-- Restaurant Entrance Door Swing -->
        <div class="flex items-center gap-2">
          <svg width="26" height="22" viewBox="0 0 28 24" class="text-stone-500" aria-hidden="true">
            <line x1="2" y1="22" x2="2" y2="2" stroke="currentColor" stroke-width="2" />
            <path d="M 2 2 A 20 20 0 0 1 22 22" fill="none" stroke="currentColor" stroke-dasharray="3 2" stroke-width="1.2" />
          </svg>
          <span class="text-[10px] font-semibold uppercase tracking-widest text-stone-600">
            Restaurant Entrance
          </span>
        </div>

        <!-- Indoor Plant Accent -->
        <div class="flex items-center gap-2 text-[10px] font-medium text-stone-500">
          <span class="h-2.5 w-2.5 rounded-full bg-[#6d8f6e]"></span>
          <span>Walking Paths &amp; Greenery</span>
        </div>
      </div>
    </div>
  </div>
</template>
