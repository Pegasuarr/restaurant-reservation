<script setup>
import { computed } from 'vue'
import { Users, Lock, Clock } from 'lucide-vue-next'

const props = defineProps({
  table: {
    type: Object,
    required: true,
  },
  status: {
    type: String,
    required: true, // 'Reservation' | 'Confirmed' | 'Checked-in' | 'Free' | 'Blocked'
  },
  reservation: {
    type: Object,
    default: null,
  },
  highlighted: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['click'])

// Unique SVG IDs per table instance so gradients/filters never collide
const uid = computed(() => `tbl-${props.table.number}`)

// Subtle status indicator styling while preserving natural wood tabletop
const statusTheme = computed(() => {
  switch (props.status) {
    case 'Reservation':
      return {
        ring: '#eab308',
        pillBg: 'bg-[#fef9c3]/95 border-[#eab308]/60 text-[#713f12]',
        dot: 'bg-[#eab308]',
        label: 'Reserved',
      }
    case 'Confirmed':
      return {
        ring: '#3b82f6',
        pillBg: 'bg-[#dbeafe]/95 border-[#60a5fa]/70 text-[#1e3a8a]',
        dot: 'bg-[#3b82f6]',
        label: 'Confirmed',
      }
    case 'Checked-in':
      return {
        ring: '#16a34a',
        pillBg: 'bg-[#dcfce7]/95 border-[#4ade80]/70 text-[#14532d]',
        dot: 'bg-[#16a34a]',
        label: 'Checked-in',
      }
    case 'Blocked':
      return {
        ring: '#6b7280',
        pillBg: 'bg-[#f3f4f6]/95 border-[#9ca3af]/70 text-[#374151]',
        dot: 'bg-[#6b7280]',
        label: 'Blocked',
      }
    case 'Free':
    default:
      return {
        ring: '#6b9078',
        pillBg: 'bg-[#eef4ef]/95 border-[#8eb099]/70 text-[#23422e]',
        dot: 'bg-[#6b9078]',
        label: 'Free',
      }
  }
})

// SVG canvas dimensions & furniture geometry based on table shape & capacity
const layout = computed(() => {
  const cap = props.table.capacity || 2
  const shape = props.table.shape || 'round'

  if (shape === 'round') {
    const isLarge = cap >= 6
    const w = isLarge ? 180 : 152
    const h = isLarge ? 180 : 152
    const cx = w / 2
    const cy = h / 2
    const r = isLarge ? 48 : 38
    const chairDist = r + 16
    const count = cap === 2 ? 2 : cap >= 6 ? 6 : 4
    const startAngle = count === 2 ? 0 : -90

    const chairs = Array.from({ length: count }, (_, i) => {
      const deg = startAngle + (360 / count) * i
      const rad = (deg * Math.PI) / 180
      return {
        x: cx + Math.cos(rad) * chairDist,
        y: cy + Math.sin(rad) * chairDist,
        angle: deg + 90,
      }
    })

    return { shape, w, h, cx, cy, r, chairs }
  }

  if (shape === 'square') {
    const w = 160
    const h = 160
    const cx = w / 2
    const cy = h / 2
    const size = 80
    const half = size / 2
    const offset = half + 16

    const chairs = [
      { x: cx, y: cy - offset, angle: 0 },
      { x: cx + offset, y: cy, angle: 90 },
      { x: cx, y: cy + offset, angle: 180 },
      { x: cx - offset, y: cy, angle: 270 },
    ]

    return { shape, w, h, cx, cy, tw: size, th: size, chairs }
  }

  // Rectangular table (6, 8, 10 seats)
  const isGrand = cap >= 8
  const tw = isGrand ? 168 : 132
  const th = 74
  const w = tw + 68
  const h = th + 68
  const cx = w / 2
  const cy = h / 2
  const sideCount = isGrand ? (cap >= 10 ? 4 : 3) : 2
  const chairs = []

  // Top & bottom row chairs
  const span = tw - 28
  for (let i = 0; i < sideCount; i++) {
    const t = sideCount === 1 ? 0.5 : i / (sideCount - 1)
    const xPos = cx - span / 2 + t * span
    chairs.push({ x: xPos, y: cy - th / 2 - 15, angle: 0 })
    chairs.push({ x: xPos, y: cy + th / 2 + 15, angle: 180 })
  }

  // Head & foot chairs
  if (cap >= 6) {
    chairs.push({ x: cx - tw / 2 - 15, y: cy, angle: 270 })
    chairs.push({ x: cx + tw / 2 + 15, y: cy, angle: 90 })
  }

  return { shape, w, h, cx, cy, tw, th, chairs }
})
</script>

<template>
  <button
    type="button"
    class="group relative flex flex-col items-center justify-center rounded-2xl p-2 transition-all duration-200 hover:-translate-y-1 focus:outline-none"
    :class="
      highlighted
        ? 'bg-white/55 ring-2 ring-forest-700/75 shadow-md'
        : 'hover:bg-white/35'
    "
    @click="emit('click', table)"
  >
    <!-- Top-down Architectural SVG Furniture -->
    <svg
      :width="layout.w"
      :height="layout.h"
      :viewBox="`0 0 ${layout.w} ${layout.h}`"
      class="overflow-visible drop-shadow-[0_6px_10px_rgba(38,28,16,0.12)] transition-transform duration-200 group-hover:scale-[1.03]"
      role="img"
      :aria-label="`Table ${table.number}, ${table.capacity} seats, ${statusTheme.label}`"
    >
      <defs>
        <!-- Natural Oak / Warm Walnut Wood Tabletop Gradient -->
        <linearGradient :id="`${uid}-wood`" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#d7b388" />
          <stop offset="45%" stop-color="#c69c6d" />
          <stop offset="100%" stop-color="#a87c4f" />
        </linearGradient>

        <!-- Richer Inner Wood Bevel -->
        <linearGradient :id="`${uid}-bevel`" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#e5c7a3" stop-opacity="0.65" />
          <stop offset="100%" stop-color="#7c5633" stop-opacity="0.45" />
        </linearGradient>

        <!-- Upholstered Chair Cushion -->
        <linearGradient :id="`${uid}-cushion`" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#f3eee3" />
          <stop offset="100%" stop-color="#dfd7c6" />
        </linearGradient>

        <!-- Chair Wooden Backrest -->
        <linearGradient :id="`${uid}-back`" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7a5434" />
          <stop offset="50%" stop-color="#8f6541" />
          <stop offset="100%" stop-color="#6b482b" />
        </linearGradient>

        <!-- Soft Ambient Floor Shadow -->
        <filter :id="`${uid}-shadow`" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#2c1e12" flood-opacity="0.18" />
        </filter>
      </defs>

      <!-- Chairs -->
      <g
        v-for="(chair, idx) in layout.chairs"
        :key="idx"
        :transform="`translate(${chair.x}, ${chair.y}) rotate(${chair.angle})`"
        :filter="`url(#${uid}-shadow)`"
      >
        <!-- Seat cushion -->
        <rect
          x="-11"
          y="-9"
          width="22"
          height="18"
          rx="5"
          :fill="`url(#${uid}-cushion)`"
          stroke="#b8ad99"
          stroke-width="0.9"
        />
        <!-- Subtle cushion seam -->
        <rect
          x="-8"
          y="-6"
          width="16"
          height="12"
          rx="3"
          fill="none"
          stroke="#ffffff"
          stroke-opacity="0.55"
          stroke-width="0.8"
        />
        <!-- Curved wooden backrest -->
        <path
          d="M -12 -6 C -12 -13, 12 -13, 12 -6 L 10 -4 C 9 -9, -9 -9, -10 -4 Z"
          :fill="`url(#${uid}-back)`"
          stroke="#563820"
          stroke-width="0.8"
        />
      </g>

      <!-- Subtle Status Ring Halo Underneath Tabletop -->
      <circle
        v-if="layout.shape === 'round'"
        :cx="layout.cx"
        :cy="layout.cy"
        :r="layout.r + 4"
        fill="none"
        :stroke="statusTheme.ring"
        stroke-width="2.5"
        stroke-opacity="0.85"
      />
      <rect
        v-else
        :x="layout.cx - layout.tw / 2 - 4"
        :y="layout.cy - layout.th / 2 - 4"
        :width="layout.tw + 8"
        :height="layout.th + 8"
        rx="15"
        fill="none"
        :stroke="statusTheme.ring"
        stroke-width="2.5"
        stroke-opacity="0.85"
      />

      <!-- ROUND TABLETOP -->
      <g v-if="layout.shape === 'round'" :filter="`url(#${uid}-shadow)`">
        <circle
          :cx="layout.cx"
          :cy="layout.cy"
          :r="layout.r"
          :fill="`url(#${uid}-wood)`"
          stroke="#755030"
          stroke-width="1.5"
        />
        <!-- Chamfered inner rim -->
        <circle
          :cx="layout.cx"
          :cy="layout.cy"
          :r="layout.r - 4"
          fill="none"
          :stroke="`url(#${uid}-bevel)`"
          stroke-width="1.2"
        />
        <!-- Subtle wood grain arcs -->
        <path
          :d="`M ${layout.cx - layout.r * 0.55} ${layout.cy - 10} Q ${layout.cx} ${layout.cy - 16} ${layout.cx + layout.r * 0.55} ${layout.cy - 10}`"
          fill="none"
          stroke="#7c5533"
          stroke-opacity="0.22"
          stroke-width="1"
        />
        <path
          :d="`M ${layout.cx - layout.r * 0.6} ${layout.cy + 12} Q ${layout.cx} ${layout.cy + 18} ${layout.cx + layout.r * 0.6} ${layout.cy + 12}`"
          fill="none"
          stroke="#7c5533"
          stroke-opacity="0.2"
          stroke-width="1"
        />
      </g>

      <!-- SQUARE / RECTANGULAR TABLETOP -->
      <g v-else :filter="`url(#${uid}-shadow)`">
        <rect
          :x="layout.cx - layout.tw / 2"
          :y="layout.cy - layout.th / 2"
          :width="layout.tw"
          :height="layout.th"
          rx="12"
          :fill="`url(#${uid}-wood)`"
          stroke="#755030"
          stroke-width="1.5"
        />
        <!-- Inner chamfered bevel -->
        <rect
          :x="layout.cx - layout.tw / 2 + 4"
          :y="layout.cy - layout.th / 2 + 4"
          :width="layout.tw - 8"
          :height="layout.th - 8"
          rx="9"
          fill="none"
          :stroke="`url(#${uid}-bevel)`"
          stroke-width="1.2"
        />
        <!-- Wood grain lines -->
        <line
          :x1="layout.cx - layout.tw / 2 + 12"
          :y1="layout.cy - 14"
          :x2="layout.cx + layout.tw / 2 - 12"
          :y2="layout.cy - 14"
          stroke="#7c5533"
          stroke-opacity="0.2"
          stroke-width="1"
        />
        <line
          :x1="layout.cx - layout.tw / 2 + 12"
          :y1="layout.cy + 14"
          :x2="layout.cx + layout.tw / 2 - 12"
          :y2="layout.cy + 14"
          stroke="#7c5533"
          stroke-opacity="0.2"
          stroke-width="1"
        />
        <!-- Subtle linen table runner for rectangular tables -->
        <rect
          v-if="layout.shape === 'rectangle'"
          :x="layout.cx - layout.tw / 2 + 18"
          :y="layout.cy - 9"
          :width="layout.tw - 36"
          :height="18"
          rx="3"
          fill="#f7f2e7"
          fill-opacity="0.55"
          stroke="#dfd5c1"
          stroke-width="0.7"
        />
      </g>

      <!-- Blocked Subtle Hatch Overlay -->
      <circle
        v-if="status === 'Blocked' && layout.shape === 'round'"
        :cx="layout.cx"
        :cy="layout.cy"
        :r="layout.r"
        fill="#4b5563"
        fill-opacity="0.32"
      />
      <rect
        v-else-if="status === 'Blocked'"
        :x="layout.cx - layout.tw / 2"
        :y="layout.cy - layout.th / 2"
        :width="layout.tw"
        :height="layout.th"
        rx="12"
        fill="#4b5563"
        fill-opacity="0.32"
      />

      <!-- Center Table Number Medallion -->
      <circle
        :cx="layout.cx"
        :cy="layout.cy"
        r="16"
        fill="#fcfaf4"
        fill-opacity="0.94"
        :stroke="statusTheme.ring"
        stroke-width="1.8"
      />
      <text
        :x="layout.cx"
        :y="layout.cy + 4"
        text-anchor="middle"
        class="font-serif text-[12px] font-bold fill-[#173b32] select-none"
      >
        {{ table.number }}
      </text>
    </svg>

    <!-- Status Pill & Guest Caption Below Furniture -->
    <div class="mt-0.5 flex flex-col items-center gap-1">
      <span
        class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold shadow-2xs"
        :class="statusTheme.pillBg"
      >
        <Lock v-if="status === 'Blocked'" :size="10" />
        <span v-else class="h-1.5 w-1.5 rounded-full" :class="statusTheme.dot"></span>
        <span>{{ statusTheme.label }}</span>
      </span>

      <div class="flex items-center gap-2 text-[11px] text-stone-600">
        <span class="inline-flex items-center gap-1 font-medium">
          <Users :size="11" class="text-stone-400" />
          {{ table.capacity }}
        </span>
        <span
          v-if="reservation"
          class="inline-flex items-center gap-1 font-semibold text-forest-900"
        >
          <Clock :size="11" class="text-stone-400" />
          {{ reservation.time }} · {{ reservation.name.split(' ')[0] }}
        </span>
        <span v-else class="text-stone-400">
          {{ table.zone }}
        </span>
      </div>
    </div>
  </button>
</template>
