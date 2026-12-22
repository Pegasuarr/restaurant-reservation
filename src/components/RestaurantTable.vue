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

const uid = computed(() => `tbl-${props.table.number}`)

// Subtle outline & indicator styling while preserving natural wood furniture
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
        ring: '#60a5fa',
        pillBg: 'bg-[#dbeafe]/95 border-[#60a5fa]/70 text-[#1e3a8a]',
        dot: 'bg-[#3b82f6]',
        label: 'Confirmed',
      }
    case 'Checked-in':
      return {
        ring: '#22c55e',
        pillBg: 'bg-[#dcfce7]/95 border-[#22c55e]/70 text-[#14532d]',
        dot: 'bg-[#16a34a]',
        label: 'Checked-in',
      }
    case 'Blocked':
      return {
        ring: '#9ca3af',
        pillBg: 'bg-[#f3f4f6]/95 border-[#9ca3af]/80 text-[#374151]',
        dot: 'bg-[#6b7280]',
        label: 'Blocked',
      }
    case 'Free':
    default:
      return {
        ring: '#73957f',
        pillBg: 'bg-[#eef4ef]/95 border-[#73957f]/70 text-[#23422e]',
        dot: 'bg-[#6b9078]',
        label: 'Free',
      }
  }
})

// Exact furniture geometry for each of the 10 Olive & Ember tables
const layout = computed(() => {
  const shape = props.table.shape || 'round'

  // T1, T2: Round oak table with 2 chairs
  if (shape === 'round') {
    const w = 136
    const h = 116
    const cx = w / 2
    const cy = h / 2
    const r = 34
    const chairs = [
      { x: cx - r - 15, y: cy, angle: 270, type: 'chair' },
      { x: cx + r + 15, y: cy, angle: 90, type: 'chair' },
    ]
    return { shape, w, h, cx, cy, r, chairs }
  }

  // T3, T4, T5: Square wooden table with 4 chairs (1 on each side)
  if (shape === 'square') {
    const w = 144
    const h = 144
    const cx = w / 2
    const cy = h / 2
    const size = 72
    const offset = size / 2 + 15
    const chairs = [
      { x: cx, y: cy - offset, angle: 0, type: 'chair' },
      { x: cx + offset, y: cy, angle: 90, type: 'chair' },
      { x: cx, y: cy + offset, angle: 180, type: 'chair' },
      { x: cx - offset, y: cy, angle: 270, type: 'chair' },
    ]
    return { shape, w, h, cx, cy, tw: size, th: size, chairs }
  }

  // T6, T7: Rectangular wooden table with 6 chairs (3 on each long side)
  if (shape === 'rectangle') {
    const tw = 144
    const th = 66
    const w = tw + 36
    const h = th + 62
    const cx = w / 2
    const cy = h / 2
    const chairs = []
    const xs = [cx - 42, cx, cx + 42]
    for (const xPos of xs) {
      chairs.push({ x: xPos, y: cy - th / 2 - 15, angle: 0, type: 'chair' })
      chairs.push({ x: xPos, y: cy + th / 2 + 15, angle: 180, type: 'chair' })
    }
    return { shape, w, h, cx, cy, tw, th, chairs }
  }

  // T8: Large Rectangular private table with 8 chairs (3 per long side + 2 ends)
  if (shape === 'large-rectangle') {
    const tw = 166
    const th = 72
    const w = tw + 66
    const h = th + 64
    const cx = w / 2
    const cy = h / 2
    const chairs = []
    const xs = [cx - 48, cx, cx + 48]
    for (const xPos of xs) {
      chairs.push({ x: xPos, y: cy - th / 2 - 15, angle: 0, type: 'chair' })
      chairs.push({ x: xPos, y: cy + th / 2 + 15, angle: 180, type: 'chair' })
    }
    chairs.push({ x: cx - tw / 2 - 15, y: cy, angle: 270, type: 'chair' })
    chairs.push({ x: cx + tw / 2 + 15, y: cy, angle: 90, type: 'chair' })
    return { shape, w, h, cx, cy, tw, th, chairs }
  }

  // T10: Large Banquet Table with 10 chairs (4 per long side + 2 ends)
  if (shape === 'banquet') {
    const tw = 204
    const th = 76
    const w = tw + 68
    const h = th + 66
    const cx = w / 2
    const cy = h / 2
    const chairs = []
    const xs = [cx - 66, cx - 22, cx + 22, cx + 66]
    for (const xPos of xs) {
      chairs.push({ x: xPos, y: cy - th / 2 - 15, angle: 0, type: 'chair' })
      chairs.push({ x: xPos, y: cy + th / 2 + 15, angle: 180, type: 'chair' })
    }
    chairs.push({ x: cx - tw / 2 - 15, y: cy, angle: 270, type: 'chair' })
    chairs.push({ x: cx + tw / 2 + 15, y: cy, angle: 90, type: 'chair' })
    return { shape, w, h, cx, cy, tw, th, chairs }
  }

  // T9: Chef's Counter with 2 counter stools
  const tw = 128
  const th = 38
  const w = tw + 32
  const h = th + 54
  const cx = w / 2
  const cy = 28
  const chairs = [
    { x: cx - 28, y: cy + th / 2 + 18, angle: 180, type: 'stool' },
    { x: cx + 28, y: cy + th / 2 + 18, angle: 180, type: 'stool' },
  ]
  return { shape: 'counter', w, h, cx, cy, tw, th, chairs }
})
</script>

<template>
  <button
    type="button"
    class="group relative flex flex-col items-center justify-center rounded-2xl p-2 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none"
    :class="
      highlighted
        ? 'bg-white/65 ring-2 ring-forest-700/80 shadow-md'
        : 'hover:bg-white/40'
    "
    @click="emit('click', table)"
  >
    <svg
      :width="layout.w"
      :height="layout.h"
      :viewBox="`0 0 ${layout.w} ${layout.h}`"
      class="overflow-visible transition-transform duration-200 group-hover:scale-[1.03]"
      role="img"
      :aria-label="`Table ${table.number}, ${table.capacity} seats, ${statusTheme.label}`"
    >
      <defs>
        <!-- Natural Oak Wood -->
        <linearGradient :id="`${uid}-oak`" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#dab78c" />
          <stop offset="50%" stop-color="#c59a6b" />
          <stop offset="100%" stop-color="#a87b4e" />
        </linearGradient>

        <!-- Richer Walnut Wood for Private / Banquet / Counter -->
        <linearGradient :id="`${uid}-walnut`" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#b98b5c" />
          <stop offset="55%" stop-color="#9e7044" />
          <stop offset="100%" stop-color="#805631" />
        </linearGradient>

        <!-- Inner Bevel Highlight -->
        <linearGradient :id="`${uid}-bevel`" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#f2dcc0" stop-opacity="0.65" />
          <stop offset="100%" stop-color="#6b4828" stop-opacity="0.45" />
        </linearGradient>

        <!-- Chair Linen Cushion -->
        <linearGradient :id="`${uid}-cushion`" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#f4efe5" />
          <stop offset="100%" stop-color="#dfd7c6" />
        </linearGradient>

        <!-- Chair Wooden Backrest -->
        <linearGradient :id="`${uid}-back`" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#765031" />
          <stop offset="50%" stop-color="#8c623f" />
          <stop offset="100%" stop-color="#674429" />
        </linearGradient>

        <filter :id="`${uid}-shadow`" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.8" flood-color="#2a1d11" flood-opacity="0.2" />
        </filter>
      </defs>

      <!-- Chairs & Counter Stools -->
      <g
        v-for="(seat, idx) in layout.chairs"
        :key="idx"
        :transform="`translate(${seat.x}, ${seat.y}) rotate(${seat.angle})`"
        :filter="`url(#${uid}-shadow)`"
      >
        <!-- Round Counter Stool (T9) -->
        <template v-if="seat.type === 'stool'">
          <circle cx="0" cy="0" r="10.5" fill="#6b482b" stroke="#4f331c" stroke-width="1" />
          <circle cx="0" cy="0" r="8" :fill="`url(#${uid}-cushion)`" stroke="#b8ad99" stroke-width="0.7" />
          <circle cx="0" cy="0" r="3" fill="none" stroke="#c8bfa9" stroke-width="0.7" />
        </template>

        <!-- Standard Dining Chair -->
        <template v-else>
          <rect
            x="-10.5"
            y="-8.5"
            width="21"
            height="17"
            rx="4.5"
            :fill="`url(#${uid}-cushion)`"
            stroke="#b5aa95"
            stroke-width="0.85"
          />
          <rect
            x="-7.5"
            y="-5.5"
            width="15"
            height="11"
            rx="3"
            fill="none"
            stroke="#ffffff"
            stroke-opacity="0.55"
            stroke-width="0.7"
          />
          <path
            d="M -11.5 -5.5 C -11.5 -12.5, 11.5 -12.5, 11.5 -5.5 L 9.5 -3.5 C 8.5 -8.5, -8.5 -8.5, -9.5 -3.5 Z"
            :fill="`url(#${uid}-back)`"
            stroke="#54361f"
            stroke-width="0.75"
          />
        </template>
      </g>

      <!-- Subtle Status Outline Ring -->
      <circle
        v-if="layout.shape === 'round'"
        :cx="layout.cx"
        :cy="layout.cy"
        :r="layout.r + 4"
        fill="none"
        :stroke="statusTheme.ring"
        stroke-width="2.6"
        stroke-opacity="0.9"
      />
      <rect
        v-else
        :x="layout.cx - layout.tw / 2 - 4"
        :y="layout.cy - layout.th / 2 - 4"
        :width="layout.tw + 8"
        :height="layout.th + 8"
        :rx="layout.shape === 'counter' ? 10 : 14"
        fill="none"
        :stroke="statusTheme.ring"
        stroke-width="2.6"
        stroke-opacity="0.9"
      />

      <!-- ROUND OAK TABLE (T1, T2) -->
      <g v-if="layout.shape === 'round'" :filter="`url(#${uid}-shadow)`">
        <circle
          :cx="layout.cx"
          :cy="layout.cy"
          :r="layout.r"
          :fill="`url(#${uid}-oak)`"
          stroke="#755030"
          stroke-width="1.4"
        />
        <circle
          :cx="layout.cx"
          :cy="layout.cy"
          :r="layout.r - 4"
          fill="none"
          :stroke="`url(#${uid}-bevel)`"
          stroke-width="1.1"
        />
        <!-- Wood grain -->
        <path
          :d="`M ${layout.cx - 20} ${layout.cy - 10} Q ${layout.cx} ${layout.cy - 15} ${layout.cx + 20} ${layout.cy - 10}`"
          fill="none"
          stroke="#7c5533"
          stroke-opacity="0.22"
          stroke-width="1"
        />
        <path
          :d="`M ${layout.cx - 22} ${layout.cy + 12} Q ${layout.cx} ${layout.cy + 17} ${layout.cx + 22} ${layout.cy + 12}`"
          fill="none"
          stroke="#7c5533"
          stroke-opacity="0.2"
          stroke-width="1"
        />
        <!-- Small decorative centerpiece bud vase -->
        <circle :cx="layout.cx + 16" :cy="layout.cy - 13" r="4" fill="#e8e2d5" stroke="#b5aa95" stroke-width="0.6" />
        <circle :cx="layout.cx + 16" :cy="layout.cy - 13" r="2" fill="#708d6c" />
      </g>

      <!-- SQUARE / RECTANGULAR / BANQUET / COUNTER TABLETOP -->
      <g v-else :filter="`url(#${uid}-shadow)`">
        <rect
          :x="layout.cx - layout.tw / 2"
          :y="layout.cy - layout.th / 2"
          :width="layout.tw"
          :height="layout.th"
          :rx="layout.shape === 'counter' ? 7 : 11"
          :fill="
            layout.shape === 'banquet' || layout.shape === 'large-rectangle' || layout.shape === 'counter'
              ? `url(#${uid}-walnut)`
              : `url(#${uid}-oak)`
          "
          stroke="#6b4628"
          stroke-width="1.4"
        />
        <rect
          :x="layout.cx - layout.tw / 2 + 4"
          :y="layout.cy - layout.th / 2 + 4"
          :width="layout.tw - 8"
          :height="layout.th - 8"
          :rx="layout.shape === 'counter' ? 5 : 8"
          fill="none"
          :stroke="`url(#${uid}-bevel)`"
          stroke-width="1.1"
        />
        <!-- Wood grain lines -->
        <line
          :x1="layout.cx - layout.tw / 2 + 10"
          :y1="layout.cy - (layout.th * 0.22)"
          :x2="layout.cx + layout.tw / 2 - 10"
          :y2="layout.cy - (layout.th * 0.22)"
          stroke="#5c3c20"
          stroke-opacity="0.2"
          stroke-width="0.9"
        />
        <line
          :x1="layout.cx - layout.tw / 2 + 10"
          :y1="layout.cy + (layout.th * 0.22)"
          :x2="layout.cx + layout.tw / 2 - 10"
          :y2="layout.cy + (layout.th * 0.22)"
          stroke="#5c3c20"
          stroke-opacity="0.2"
          stroke-width="0.9"
        />

        <!-- Linen table runner + decorative centerpieces for banquet & large tables -->
        <rect
          v-if="layout.shape === 'banquet' || layout.shape === 'large-rectangle' || layout.shape === 'rectangle'"
          :x="layout.cx - layout.tw / 2 + 18"
          :y="layout.cy - 8"
          :width="layout.tw - 36"
          :height="16"
          rx="3"
          fill="#f7f2e7"
          fill-opacity="0.52"
          stroke="#dfd5c1"
          stroke-width="0.65"
        />

        <!-- Decorative candle/floral accents on T8 & T10 -->
        <template v-if="layout.shape === 'banquet' || layout.shape === 'large-rectangle'">
          <circle :cx="layout.cx - 44" :cy="layout.cy" r="4.5" fill="#fcfaf4" stroke="#c8bfa9" stroke-width="0.7" />
          <circle :cx="layout.cx - 44" :cy="layout.cy" r="2" fill="#e6a23c" />
          <circle :cx="layout.cx + 44" :cy="layout.cy" r="4.5" fill="#fcfaf4" stroke="#c8bfa9" stroke-width="0.7" />
          <circle :cx="layout.cx + 44" :cy="layout.cy" r="2" fill="#e6a23c" />
        </template>
      </g>

      <!-- Blocked Gray Overlay -->
      <circle
        v-if="status === 'Blocked' && layout.shape === 'round'"
        :cx="layout.cx"
        :cy="layout.cy"
        :r="layout.r"
        fill="#6b7280"
        fill-opacity="0.48"
      />
      <rect
        v-else-if="status === 'Blocked'"
        :x="layout.cx - layout.tw / 2"
        :y="layout.cy - layout.th / 2"
        :width="layout.tw"
        :height="layout.th"
        :rx="layout.shape === 'counter' ? 7 : 11"
        fill="#6b7280"
        fill-opacity="0.48"
      />

      <!-- Center Table Number Medallion -->
      <circle
        :cx="layout.cx"
        :cy="layout.cy"
        :r="layout.shape === 'counter' ? 13 : 15"
        fill="#fcfaf4"
        fill-opacity="0.95"
        :stroke="statusTheme.ring"
        stroke-width="1.8"
      />
      <text
        :x="layout.cx"
        :y="layout.cy + 4"
        text-anchor="middle"
        class="font-serif text-[11px] font-bold fill-[#173b32] select-none"
      >
        {{ table.number }}
      </text>
    </svg>

    <!-- Status Pill & Guest Info -->
    <div class="mt-0.5 flex flex-col items-center gap-0.5">
      <span
        class="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold shadow-2xs"
        :class="statusTheme.pillBg"
      >
        <Lock v-if="status === 'Blocked'" :size="9" />
        <span v-else class="h-1.5 w-1.5 rounded-full" :class="statusTheme.dot"></span>
        <span>{{ statusTheme.label }}</span>
      </span>

      <div class="flex items-center gap-1.5 text-[10px] text-stone-600">
        <span class="inline-flex items-center gap-0.5 font-medium">
          <Users :size="10" class="text-stone-400" />
          {{ table.capacity }}
        </span>
        <span
          v-if="reservation"
          class="inline-flex items-center gap-0.5 font-semibold text-forest-900"
        >
          <Clock :size="10" class="text-stone-400" />
          {{ reservation.time }} · {{ reservation.name.split(' ')[0] }}
        </span>
      </div>
    </div>
  </button>
</template>
