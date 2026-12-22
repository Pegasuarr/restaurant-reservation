<script setup>
import { computed } from 'vue'
import RestaurantTable from './RestaurantTable.vue'
import TableStatusLegend from './TableStatusLegend.vue'

const props = defineProps({
  area: {
    type: String,
    required: true,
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

const areaTables = computed(() => {
  return props.tables.filter((t) => t.area === props.area)
})

const tableEntries = computed(() => {
  const timeFilter = props.selectedTime || null
  return areaTables.value.map((table) => ({
    table,
    status: props.getTableStatus(table.number, props.selectedDate, timeFilter),
    reservation: props.getTableReservation(table.number, props.selectedDate, timeFilter),
  }))
})

const statusCounts = computed(() => {
  const counts = {
    Reservation: 0,
    Confirmed: 0,
    'Checked-in': 0,
    Free: 0,
    Blocked: 0,
  }
  for (const entry of tableEntries.value) {
    if (counts[entry.status] !== undefined) {
      counts[entry.status] += 1
    }
  }
  return counts
})

// Area-specific flooring & architectural details
const interiorTheme = computed(() => {
  if (props.area === 'Main Dining') {
    return {
      floorStyle: {
        backgroundColor: '#efe7d6',
        backgroundImage:
          'repeating-linear-gradient(90deg, rgba(168, 134, 92, 0.08) 0px, rgba(168, 134, 92, 0.08) 1px, transparent 1px, transparent 52px), repeating-linear-gradient(0deg, rgba(168, 134, 92, 0.05) 0px, rgba(168, 134, 92, 0.05) 1px, transparent 1px, transparent 140px)',
      },
      windowLabel: 'Courtyard Windows',
      counterLabel: 'Host & Reception',
      featureLabel: 'Open Wood-Fired Hearth',
      entranceLabel: 'Main Entrance',
    }
  }
  if (props.area === 'VIP Room') {
    return {
      floorStyle: {
        backgroundColor: '#ebe2cf',
        backgroundImage:
          'repeating-linear-gradient(45deg, rgba(138, 104, 68, 0.06) 0px, rgba(138, 104, 68, 0.06) 2px, transparent 2px, transparent 36px), repeating-linear-gradient(-45deg, rgba(138, 104, 68, 0.05) 0px, rgba(138, 104, 68, 0.05) 2px, transparent 2px, transparent 36px)',
      },
      windowLabel: 'Olive Garden Terrace',
      counterLabel: 'Sommelier Bar',
      featureLabel: 'Private Wine Cellar',
      entranceLabel: 'VIP Lounge Entry',
    }
  }
  return {
    floorStyle: {
      backgroundColor: '#f1eadc',
      backgroundImage:
        'linear-gradient(90deg, rgba(160, 140, 110, 0.06) 1px, transparent 1px), linear-gradient(rgba(160, 140, 110, 0.06) 1px, transparent 1px)',
      backgroundSize: '48px 48px',
    },
    windowLabel: 'Terrace Glass Wall',
    counterLabel: 'Banquet Service Bar',
    featureLabel: 'Acoustic Stage',
    entranceLabel: 'Event Hall Doors',
  }
})
</script>

<template>
  <div class="flex flex-col gap-4">
    <!-- Architectural Floor Plan Interior -->
    <div
      class="relative overflow-hidden rounded-3xl border-[6px] border-[#d8d0bf] shadow-inner"
      :style="interiorTheme.floorStyle"
    >
      <!-- Top Wall Windows (Architectural Glass Panes + Soft Daylight Glow) -->
      <div class="pointer-events-none absolute inset-x-10 top-0 flex justify-around">
        <div
          v-for="w in 3"
          :key="w"
          class="h-2.5 w-24 rounded-b-md border border-[#b5c7c4] bg-[#dce9e6]/90 shadow-[0_8px_22px_rgba(255,252,240,0.9)] sm:w-32"
        ></div>
      </div>

      <!-- Subtle Warm Ambient Pendant Lighting Halos -->
      <div
        class="pointer-events-none absolute left-1/4 top-1/3 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-100/35 blur-2xl"
      ></div>
      <div
        class="pointer-events-none absolute right-1/4 bottom-1/3 h-52 w-52 translate-x-1/2 translate-y-1/2 rounded-full bg-amber-100/30 blur-2xl"
      ></div>

      <!-- Top-Left & Top-Right Indoor Olive Plants (Top-Down SVG) -->
      <svg
        width="46"
        height="46"
        viewBox="0 0 46 46"
        class="pointer-events-none absolute left-3 top-3 opacity-90 drop-shadow-xs"
        aria-hidden="true"
      >
        <circle cx="23" cy="23" r="14" fill="#c9b99f" stroke="#9e8b70" stroke-width="1.2" />
        <ellipse cx="16" cy="18" rx="8" ry="5" transform="rotate(-25 16 18)" fill="#6d8f6e" />
        <ellipse cx="30" cy="18" rx="8" ry="5" transform="rotate(25 30 18)" fill="#5c7d5d" />
        <ellipse cx="18" cy="29" rx="8" ry="5" transform="rotate(20 18 29)" fill="#5c7d5d" />
        <ellipse cx="29" cy="29" rx="8" ry="5" transform="rotate(-20 29 29)" fill="#7da07e" />
        <circle cx="23" cy="23" r="6" fill="#88ab89" />
      </svg>

      <svg
        width="46"
        height="46"
        viewBox="0 0 46 46"
        class="pointer-events-none absolute right-3 top-3 opacity-90 drop-shadow-xs"
        aria-hidden="true"
      >
        <circle cx="23" cy="23" r="14" fill="#c9b99f" stroke="#9e8b70" stroke-width="1.2" />
        <ellipse cx="16" cy="18" rx="8" ry="5" transform="rotate(-25 16 18)" fill="#6d8f6e" />
        <ellipse cx="30" cy="18" rx="8" ry="5" transform="rotate(25 30 18)" fill="#5c7d5d" />
        <ellipse cx="18" cy="29" rx="8" ry="5" transform="rotate(20 18 29)" fill="#5c7d5d" />
        <ellipse cx="29" cy="29" rx="8" ry="5" transform="rotate(-20 29 29)" fill="#7da07e" />
        <circle cx="23" cy="23" r="6" fill="#88ab89" />
      </svg>

      <!-- Top Interior Header Bar -->
      <div class="relative z-10 flex items-center justify-between px-14 pt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500/80">
        <span>{{ area }} · {{ areaTables.length }} Tables</span>
        <span class="rounded-full border border-[#d9d0be] bg-white/70 px-3 py-0.5 backdrop-blur-xs">
          {{ interiorTheme.windowLabel }}
        </span>
      </div>

      <!-- Main Dining Floor + Walking Paths -->
      <div class="relative z-10 px-5 py-6 sm:px-8 sm:py-8">
        <!-- Optional subtle woven rug zone in VIP Room -->
        <div
          v-if="area === 'VIP Room'"
          class="pointer-events-none absolute inset-x-10 inset-y-8 rounded-3xl border border-[#d4c6ae]/70 bg-[#e6dac3]/45"
        ></div>

        <div class="relative grid min-h-[360px] grid-cols-1 place-items-center gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          <RestaurantTable
            v-for="entry in tableEntries"
            :key="entry.table.number"
            :table="entry.table"
            :status="entry.status"
            :reservation="entry.reservation"
            :highlighted="highlightedTableNumber === entry.table.number"
            @click="emit('select-table', entry.table)"
          />
        </div>
      </div>

      <!-- Bottom Architectural Features: Reception Counter, Entrance Door & Hearth/Bar -->
      <div class="relative z-10 flex flex-wrap items-end justify-between gap-4 border-t border-[#ded5c2]/80 bg-[#e8dfcd]/45 px-5 py-3">
        <!-- Host / Reception Counter (Top-Down Furniture) -->
        <div class="flex items-center gap-3">
          <div class="flex h-7 w-24 items-center justify-center rounded-lg border border-[#755030] bg-gradient-to-b from-[#b98c5c] to-[#966a3f] text-[9px] font-bold uppercase tracking-wider text-cream-50 shadow-xs">
            Reception
          </div>
          <span class="text-[10px] font-medium text-stone-500">
            {{ interiorTheme.counterLabel }}
          </span>
        </div>

        <!-- Entrance Door Swing Indicator -->
        <div class="flex items-center gap-2">
          <svg width="28" height="24" viewBox="0 0 28 24" class="text-stone-500" aria-hidden="true">
            <line x1="2" y1="22" x2="2" y2="2" stroke="currentColor" stroke-width="2" />
            <path d="M 2 2 A 20 20 0 0 1 22 22" fill="none" stroke="currentColor" stroke-dasharray="3 2" stroke-width="1.2" />
          </svg>
          <span class="text-[10px] font-semibold uppercase tracking-widest text-stone-500">
            {{ interiorTheme.entranceLabel }}
          </span>
        </div>

        <!-- Hearth / Cellar / Stage Badge -->
        <div class="flex items-center gap-2">
          <span class="h-2 w-2 rounded-full bg-amber-500/80"></span>
          <span class="text-[10px] font-semibold uppercase tracking-widest text-stone-500">
            {{ interiorTheme.featureLabel }}
          </span>
        </div>
      </div>
    </div>

    <!-- Status Legend -->
    <TableStatusLegend :counts="statusCounts" />
  </div>
</template>
